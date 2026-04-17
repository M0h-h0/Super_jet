import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Trip } from '../../models/trip.model';

@Injectable({
  providedIn: 'root'
})
export class TripService {
  private apiUrl = 'http://localhost:8084/transportation/route';
  private apiAllUrl = 'http://localhost:8084/transportation/routes';

  constructor(private http: HttpClient) {}

  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiAllUrl).pipe(
      map(data => data.map(item => ({
        id: item.id,
        bus_id: item.bus_id,
        route_id: item.route_id,
        arrival_time: item.arrival_time,
        total_seats: item.total_seats,
        available_seats: item.available_seats,
        price: item.price
      })))
    );
  }

  getTrip(id: number): Observable<Trip> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(item => ({
        id: item.id,
        bus_id: item.bus_id,
        route_id: item.route_id || item.trip_id,
        arrival_time: item.arrival_time || item.arrival_date,
        total_seats: item.total_seats,
        available_seats: item.available_seats,
        price: item.price
      }))
    );
  }

  private formatForJava(dateStr: string | undefined): string | null {
    if (!dateStr) return null;
    try {
      return new Date(dateStr).toISOString();
    } catch (e) {
      return null;
    }
  }

  addTrip(trip: Omit<Trip, 'id'>): Observable<any> {
    const payload = {
      bus_id: trip['bus_id'],
      trip_id: trip['route_id'],
      arrival_date: this.formatForJava(trip['arrival_time']),
      total_seats: trip['total_seats'],
      available_seats: trip['available_seats'],
      price: trip['price']
    };
    return this.http.post(this.apiUrl, payload, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      responseType: 'text'
    });
  }

  updateTrip(trip: Trip): Observable<any> {
    const payload = {
      id: trip.id,
      bus_id: trip.bus_id,
      route_id: trip.route_id,
      arrival_date: this.formatForJava(trip.arrival_time),
      total_seats: trip.total_seats,
      available_seats: trip.available_seats,
      price: trip.price
    };
    return this.http.put(this.apiUrl, payload, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      responseType: 'text'
    });
  }

  deleteTrip(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      responseType: 'text'
    });
  }
}

