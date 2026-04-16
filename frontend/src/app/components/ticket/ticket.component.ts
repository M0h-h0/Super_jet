import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from './ticket.service';
import { AuthService } from '../../services/auth.service';

export interface Ticket {
  id: number;
  trip_id: number;
  passenger_name: string;
  seat_number: string;
}

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket.component.html',
  styleUrls: ['./ticket.component.css']
})
export class TicketComponent implements OnInit {
  tickets: Ticket[] = [];
  searchText: string = '';

  activeTicket: Partial<Ticket> = {};
  showAddModal: boolean = false;
  showEditModal: boolean = false;

  constructor(
    private ticketService: TicketService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.ticketService.getTickets().subscribe({
      next: (data) => this.tickets = data,
      error: (err) => {
        console.error(err);
        this.tickets = [
          {id: 1, trip_id: 101, passenger_name: 'Ahmed Ali', seat_number: 'A1'},
          {id: 2, trip_id: 102, passenger_name: 'Mohamed Hassan', seat_number: 'B5'}
        ];
      }
    });
  }

  get filteredTickets(): Ticket[] {
    if (!this.searchText) return this.tickets;
    const s = this.searchText.toLowerCase();
    return this.tickets.filter(t => 
      t.passenger_name.toLowerCase().includes(s) || 
      t.seat_number.toLowerCase().includes(s)
    );
  }

  openAddModal(): void {
    this.activeTicket = {};
    this.showAddModal = true;
  }

  openEditModal(ticket: Ticket): void {
    this.activeTicket = { ...ticket };
    this.showEditModal = true;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.activeTicket = {};
  }

  saveTicket(): void {
    if (this.showEditModal) {
      this.ticketService.updateTicket(this.activeTicket as Ticket).subscribe({
        next: () => { this.loadTickets(); this.closeModals(); },
        error: (err) => console.error(err)
      });
    } else {
      this.ticketService.addTicket(this.activeTicket as Ticket).subscribe({
        next: () => { this.loadTickets(); this.closeModals(); },
        error: (err) => console.error(err)
      });
    }
  }

  deleteTicket(ticket: Ticket): void {
    if (confirm(`Delete ticket for ${ticket.passenger_name}?`)) {
      this.ticketService.deleteTicket(ticket.id).subscribe({
        next: () => this.loadTickets(),
        error: (err) => console.error(err)
      });
    }
  }

  getUniquePassengers(): number {
    return new Set(this.tickets.map(t => t.passenger_name)).size;
  }
}

