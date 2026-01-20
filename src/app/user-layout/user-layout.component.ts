import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import * as jwt_decode from "jwt-decode";

@Component({
  selector: 'app-user-layout',
  templateUrl: './user-layout.component.html',
  styleUrls: ['./user-layout.component.css']
})
export class UserLayoutComponent implements OnInit {

  public decodedToken: any;
  public userName: string | undefined;

  constructor(private auth: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.decodedToken = this.auth.decodeToken();
    this.userName = this.decodedToken.unique_name[1];
    console.log(this.decodedToken);
  }

  logout(){
    localStorage.clear();
    this.router.navigate(['/login']);
  }
  
}
