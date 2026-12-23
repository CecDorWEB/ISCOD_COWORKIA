import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginInfo } from '../models/loginInfo';
import { LoginResponseDTO } from '../models/loginResponseDTO';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isConnected = signal(!!sessionStorage.getItem('token'));

  private publicUrl = 'http://localhost:8080/api/public';

  constructor(private http: HttpClient) {}
  getConnexion(login: LoginInfo): Observable<LoginResponseDTO> {
    return this.http.post<LoginResponseDTO>(`${this.publicUrl}/login`, login);
  }

  setTokenRole(token: string, role: string): void {
    sessionStorage.setItem('token', token);
    sessionStorage.setItem('role', role);
    this.isConnected.set(true);
  }

  logOut(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('role');
    this.isConnected.set(false);
  }

  getRole(): string | null {
    return sessionStorage.getItem('role');
  }

  getToken(): string | null {
    return sessionStorage.getItem('token');
  }
}
