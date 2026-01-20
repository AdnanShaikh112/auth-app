import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private url = "https://localhost:7205/api/auth/register";

  constructor(private http: HttpClient) { }

  register(user: any) {
    return this.http.post<any>(this.url, user);
  }

}
