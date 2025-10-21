import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
username = '';
  password = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    const credentials = { username: this.username, password: this.password };

   this.auth.login({ username: this.username, password: this.password }).subscribe({
  next: (res: any) => {
    console.log("Login response:", res); // logs the object correctly
    localStorage.setItem('token', res.token); // save JWT
    this.router.navigate(['/books']); // redirect after login
  },
  error: (err: any) => {
    console.error("Login error:", err); // logs error object
    this.errorMessage = err.error?.message || "Login failed";
  }
});

  }
}

