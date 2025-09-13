import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface User {
  username?: string;
  password: string;
  email: string;
  phoneNumber?: string;
}

interface JwtResponse {
  jwtToken: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // ✅ Base URL includes context path
  private apiUrl = 'http://localhost:8080/api/v2';

  constructor(private http: HttpClient) {}

  // ----------------------------- Login -----------------------------
  login(email: string, password: string): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(`${this.apiUrl}/auth/login`, { email, password }).pipe(
      tap(res => {
        localStorage.setItem('authToken', res.jwtToken);
        localStorage.setItem('email', res.email);
      })
    );
  }

  // ----------------------------- Register -----------------------------
  register(user: User): Observable<string> {
    return this.http.post(`${this.apiUrl}/auth/register`, user, { responseType: 'text' });
  }

  // ----------------------------- Get all users -----------------------------
  getAllUsers(): Observable<User[]> {
    const token = localStorage.getItem('authToken') || '';
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get<User[]>(`${this.apiUrl}/user`, { headers });
  }

  // ----------------------------- Logout -----------------------------
  logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('email');
  }

  // ----------------------------- Helpers -----------------------------
  getEmail(): string | null {
    return localStorage.getItem('email');
  }

  getUsername(): string | null {
    const email = this.getEmail();
    return email ? email.split('@')[0] : null; // ✅ use prefix of email as username
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('authToken');
  }
}
