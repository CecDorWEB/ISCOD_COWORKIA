import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { LoginInfo } from '../models/loginInfo';
import { LoginResponseDTO } from '../models/loginResponseDTO';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:8080/api/users/dto';
  private publicUrl = 'http://localhost:8080/api/public';

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getToken(login: LoginInfo): Observable<LoginResponseDTO> {
    return this.http.post<LoginResponseDTO>(`${this.publicUrl}/login`, login);
  }
}
