import { Component, OnInit } from '@angular/core';
import { ChatService } from '../services/chat.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {

  public messageContent = '';
  public messages = this.chatService.messages;

  chats: any[] = [];

  currentUserId = '';
  selectedUser: any;
  selectedUserId: any;

  constructor(private chatService: ChatService, private authService: AuthService) { }

  ngOnInit(): void {
    const decodedToken = this.authService.decodeToken();
    this.currentUserId = decodedToken.nameid;
    this.chatService.currentUserId = this.currentUserId;

    this.load();
  }

  load(): void {

    this.chatService.get().subscribe(res => {

      this.chats = res.filter(c => c.userId != this.currentUserId); 

      if(this.chats.length > 0){
        this.openChat(this.chats[0]);
      }
      console.log(this.chats);
    })
  }

  openChat(user: any) {
    this.selectedUser = user;
    this.selectedUserId = user.userId
    
    if(!this.messages[this.selectedUserId]) {
      this.messages[this.selectedUserId] = [];
    }
    console.log(this.selectedUser);
  }

  public sendMessage(): void {

    if (!this.messageContent.trim() || !this.selectedUserId) return;

    let msg = {
      senderId: this.currentUserId,
      message: this.messageContent,
      timestamp: new Date()
    };

    if(!this.messages[this.selectedUserId]) {
      this.messages[this.selectedUserId] = [];
    }

    this.messages[this.selectedUserId].push(msg);

    this.chatService.sendMessage(this.selectedUserId.toString(), this.messageContent);
    this.messageContent = '';
    
  }

}
