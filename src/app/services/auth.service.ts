import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import * as jwt_decode from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private url = "https://localhost:7205/api/auth/login";

  constructor(private http: HttpClient) {}

  login(user: any) {
    return this.http.post<any>(this.url, user);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  decodeToken(): any {
    const token = this.getToken();
    if(token){
      try{
        return jwt_decode.jwtDecode(token);
        
      } catch(e){
        console.error("error decoding token", e);
        return;
      }
    }
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }
}
