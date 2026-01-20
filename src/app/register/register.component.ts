import { Component, OnInit } from '@angular/core';
import { RegisterService } from '../services/register.service';
import { AuthService } from '../services/auth.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  message = "";

  user = {
    fullName: '',
    email: '',
    password: ''
  };

  constructor(private regService: RegisterService, private authService: AuthService,
    private router: Router) { }

  confirmPassword = '';
  toc = false;

  register() {

    if (this.user.password !== this.confirmPassword) {
      Swal.fire({
        text: "Passwords do not match",
        icon: "error",
        confirmButtonText: "Ok, got it!"
      });
      return;
    }

    this.regService.register(this.user).subscribe({
      next: (res) => {
        Swal.fire({
          text: "Registration successful!",
          icon: "success",
          confirmButtonText: "Ok, got it!",
          customClass: { confirmButton: "btn btn-primary" }
        }).then(result => {
          if (result.isConfirmed) {
            this.router.navigate(['/login']);
          }
        });
      },
      error: (err) => {
        const msg = err.error?.message;

        if (msg === "Email already exists") {
          Swal.fire({
            text: "Email already exists. Please use another email.",
            icon: "warning",
            confirmButtonText: "Ok, got it!",
            customClass: { confirmButton: "btn btn-primary" }
          });
        } else {
          Swal.fire({
            text: "Registration failed, please try again.",
            icon: "error",
            confirmButtonText: "Ok, got it!",
            customClass: { confirmButton: "btn btn-primary" }
          });
        }
      }

    });
  }

}
