import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Login } from '../login/login';


@Component({
  selector: 'app-signup',
  imports: [FormsModule,CommonModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  username = '';
  fullName = '';
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  onRegister() {
    const userData = {
      username: this.username,
      fullName: this.fullName,
      email: this.email,
      password: this.password
    };

    this.auth.register(userData).subscribe({
      next: () => {
        alert('Registration successful!');
        this.router.navigate(['/']);
      },
      error: err => {
        alert('Registration failed: ' + err.error);
      }
    });
  }
}