import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Site } from '../models/site';

@Injectable({
  providedIn: 'root',
})
export class SpaceService {
  private apiUrlprivate = 'http://localhost:8080/api/sites';
  private apiUrlpublic = 'http://localhost:8080/api/public/sites';

  constructor(private http: HttpClient) {}

  getSites(): Observable<Site[]> {
    return this.http.get<Site[]>(this.apiUrlprivate);
  }

  getSitesPublic(): Observable<Site[]> {
    return this.http.get<Site[]>(this.apiUrlpublic);
  }
}
