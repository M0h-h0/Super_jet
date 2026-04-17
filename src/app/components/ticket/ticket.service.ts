import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket } from '../../models/trip.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private apiUrl = 'http://localhost:8084/ticket';
  private apiAllUrl = 'http://localhost:8084/tickets';

  constructor(private http: HttpClient) {}

  getTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(this.apiAllUrl);
  }

  getTicket(id: number): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.apiUrl}/${id}`);
  }

  addTicket(ticket: Ticket): Observable<any> {
    const payload = {
      trip_id: ticket.trip_id,
      passenger_name: ticket.passenger_name,
      seat_number: ticket.seat_number,
      employee_id: 1,
      booking_date: ticket.booking_date,
      payment_method: ticket.payment_method,
      status: ticket.status
    };
    return this.http.post(this.apiUrl, payload, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      responseType: 'text'
    });
  }

  updateTicket(ticket: Ticket): Observable<any> {
    const payload = {
      trip_id: ticket.trip_id,
      passenger_name: ticket.passenger_name,
      seat_number: ticket.seat_number,
      employee_id: 1,
      booking_date: ticket.booking_date,
      payment_method: ticket.payment_method,
      status: ticket.status
    };
    return this.http.put(this.apiUrl, payload, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      responseType: 'text'
    });
  }

  deleteTicket(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      responseType: 'text'
    });
  }
}

