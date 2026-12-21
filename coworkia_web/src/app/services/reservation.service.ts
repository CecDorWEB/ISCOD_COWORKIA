import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reservation } from '../models/reservation';
import { ReservationSearch } from '../interfaces/ReservationSearch';
import { ReservationDTO } from '../models/reservationDTO';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  private apiUrl = 'http://localhost:8080/api/reservations';

  constructor(private http: HttpClient) {}

  getReservationsByDate(search: ReservationSearch): Observable<Reservation[]> {
    return this.http.post<Reservation[]>(`${this.apiUrl}/consult`, search);
  }

  addReservation(reservation: ReservationDTO): Observable<number> {
    console.log('dans le service' + reservation.endingDate);
    return this.http.post<number>(this.apiUrl, reservation);
  }
}
