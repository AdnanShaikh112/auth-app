import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  message = "";

  user = {
    email: '',
    password: ''
  };

  loading = false;

  constructor(private authService: AuthService, private router: Router, private route: ActivatedRoute) {}

  login(): void {
    this.loading = true;
    this.message = '';

    this.authService.login(this.user).subscribe({
      next: (res) => {
        this.authService.saveToken(res.token);
        this.loading = false;

        Swal.fire({
          text: "You have successfully logged in!",
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok, got it!",
          customClass: {
            confirmButton: "btn btn-primary"
          }
        }).then(result => {
          if (result.isConfirmed) {
            this.router.navigate(['/product']);
          }
        });
      },
      error: () => {
        this.loading = false;

        Swal.fire({
          text: "Invalid email or password",
          icon: "error",
          buttonsStyling: false,
          confirmButtonText: "Ok, got it!",
          customClass: {
            confirmButton: "btn btn-primary"
          }
        });
      }
    });
  }

}
