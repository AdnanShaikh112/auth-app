import { Injectable, NgZone } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private url = "https://localhost:7205/api/chat";

  public messages: { [userId: string]: 
    { senderId: string; message: string; timestamp: Date }[] } = {};

  public currentUserId = '';
  private hubConnection: signalR.HubConnection

  constructor(private zone: NgZone, private http: HttpClient) {
    
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('https://localhost:7205/chatHub', {
        withCredentials: true,
        accessTokenFactory: () => localStorage.getItem('token')!
      })
      .build();

    this.hubConnection.start().catch(err => console.error(err));

    this.hubConnection.on('ReceiveMessage', (senderId: string, message: string, timestamp?: string) => {
      this.zone.run(() => {
        if(!this.messages[senderId]) {
          this.messages[senderId] = [];
        }

        this.messages[senderId].push({
          senderId: senderId,
          message: message,
          timestamp: timestamp ? new Date(timestamp) : new Date()
        });
      });
    });
   }
   
   public sendMessage(receiverId: string, message: string)
   {
      if (receiverId) {
        this.hubConnection.invoke('SendPrivateMessage', receiverId, message)
        .catch(err => console.error(err));

      }
   }

   get() {
    return this.http.get<any[]>(this.url);
  }

  
}
