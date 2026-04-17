import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Route } from '../../models/trip.model';

@Injectable({
  providedIn: 'root'
})
export class RouteService {
  private apiUrl = 'http://localhost:8084/transportation/trip';
  private apiAllUrl = 'http://localhost:8084/transportation/trips';

  constructor(private http: HttpClient) {}

  getRoutes(): Observable<any[]> {
    return this.http.get<any[]>(this.apiAllUrl);
  }

  getRoute(id: number): Observable<Route> {
    return this.http.get<Route>(`${this.apiUrl}/${id}`);
  }

  addRoute(route: Route): Observable<any> {
    return this.http.post(this.apiUrl, route, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      responseType: 'text'
    });
  }

  updateRoute(route: Route): Observable<any> {
    return this.http.put(this.apiUrl, route, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      responseType: 'text'
    });
  }

  deleteRoute(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      responseType: 'text'
    });
  }
}

