import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginInfo } from '../models/loginInfo';
import { LoginResponseDTO } from '../models/loginResponseDTO';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isConnected = signal(!!this.getToken());

  private publicUrl = 'http://localhost:8080/api/public';

  constructor(private http: HttpClient) {}
  getConnexion(login: LoginInfo): Observable<LoginResponseDTO> {
    return this.http.post<LoginResponseDTO>(`${this.publicUrl}/login`, login);
  }

  setUserSession(response: LoginResponseDTO): void {
    sessionStorage.setItem('user', JSON.stringify(response));
    this.isConnected.set(true);
  }

  logOut(): void {
    sessionStorage.removeItem('user');
    this.isConnected.set(false);
  }

  getRole(): string | null {
    return this.getUser()?.role ?? null;
  }

  getToken(): string | null {
    return this.getUser()?.token ?? null;
  }

  getUser(): LoginResponseDTO | null {
    const user = sessionStorage.getItem('user');
    return user ? (JSON.parse(user) as LoginResponseDTO) : null;
  }
}
