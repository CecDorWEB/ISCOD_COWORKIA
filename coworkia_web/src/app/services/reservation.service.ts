import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reservation } from '../models/reservation';
import { ReservationSearch } from '../interfaces/ReservationSearch';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  private apiUrl = 'http://localhost:8080/api/reservations/consult';

  constructor(private http: HttpClient) {}

  getReservationsByDate(search: ReservationSearch): Observable<Reservation[]> {
    return this.http.post<Reservation[]>(this.apiUrl, search);
  }
}
