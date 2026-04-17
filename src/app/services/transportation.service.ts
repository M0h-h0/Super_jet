import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Country {
  id?: number;
  countryName: string;
}

export interface Bus {
  id?: number;
  capacity: number;
  marque: string;
  plateNumber: string;
  type: string;
}

export interface Trip {
  id?: number;
  fromLocation: string;
  toLocation: string;
  arrivalTime: Date;
}

export interface Ticket {
  id?: number;
  passengerName: string;
  seatNumber: string;
  tripId: number;
  employeeId: number;
}

export interface Employee {
  id?: number;
  employeeName: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransportationService {
  private baseUrl = '/transportation';

  constructor(private http: HttpClient) {}

  // Country endpoints
  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.baseUrl}/countries`);
  }

  getCountryById(id: number): Observable<Country> {
    return this.http.get<Country>(`${this.baseUrl}/country/${id}`);
  }

  addCountry(country: Country): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/country`, country);
  }

  updateCountry(country: Country): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/country`, country);
  }

  deleteCountry(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/country/${id}`);
  }

  // Additional endpoints can be added here as needed
  // (Bus, Trip, Ticket, Employee endpoints would be similar)
}
