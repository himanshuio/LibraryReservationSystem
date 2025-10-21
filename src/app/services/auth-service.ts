import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

interface LoginResponse {
  username: string;
  role: string;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://localhost:7222/api/Auth';
  private tokenKey = 'jwtToken';
  private roleKey = 'userRole';
  private usernameKey = 'username';

  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient) {}

  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/signup`, userData);
  }

  login(credentials: any): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(res => {
        localStorage.setItem(this.tokenKey, res.token);
        localStorage.setItem(this.roleKey, res.role);
        localStorage.setItem(this.usernameKey, res.username);
        this.isLoggedInSubject.next(true);
      })
    );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.roleKey);
    localStorage.removeItem(this.usernameKey);
    this.isLoggedInSubject.next(false);
  }

  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  getUserRole() {
    return localStorage.getItem(this.roleKey);
  }

  getUsername() {
    return localStorage.getItem(this.usernameKey);
  }

  hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
  isLoggedIn(): boolean {
  return !!localStorage.getItem(this.tokenKey); 
}

}
