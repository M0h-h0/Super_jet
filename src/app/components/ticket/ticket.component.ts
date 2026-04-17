import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from './ticket.service';
import { AuthService } from '../../services/auth.service';
import { Ticket } from '../../models/trip.model';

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
          {id: 1, trip_id: 101, passenger_name: 'Ahmed Ali', seat_number: 'A1', booking_date: '2024-01-15', payment_method: 'Credit Card', status: 'Confirmed'},
          {id: 2, trip_id: 102, passenger_name: 'Mohamed Hassan', seat_number: 'B5', booking_date: '2024-01-16', payment_method: 'Cash', status: 'Pending'}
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
      // Update existing ticket
      this.ticketService.updateTicket(this.activeTicket as Ticket).subscribe({
        next: () => {
          this.loadTickets();
          this.closeModals();
          alert('Ticket updated successfully!');
        },
        error: (err) => {
          console.error('Update error:', err);
          // Fallback: update local data if API fails
          const index = this.tickets.findIndex(t => t.id === this.activeTicket.id);
          if (index !== -1) {
            this.tickets[index] = { ...this.activeTicket } as Ticket;
            this.closeModals();
            alert('Ticket updated locally (API unavailable)');
          } else {
            alert('Failed to update ticket');
          }
        }
      });
    } else {
      // Add new ticket
      this.ticketService.addTicket(this.activeTicket as Ticket).subscribe({
        next: () => {
          this.loadTickets();
          this.closeModals();
          alert('Ticket created successfully!');
        },
        error: (err) => {
          console.error('Add error:', err);
          // Fallback: add to local data if API fails
          const newTicket = {
            ...this.activeTicket,
            id: Math.max(...this.tickets.map(t => t.id), 0) + 1
          } as Ticket;
          this.tickets.push(newTicket);
          this.closeModals();
          alert('Ticket created locally (API unavailable)');
        }
      });
    }
  }

  deleteTicket(ticket: Ticket): void {
    if (confirm(`Delete ticket for ${ticket.passenger_name}?`)) {
      this.ticketService.deleteTicket(ticket.id).subscribe({
        next: () => {
          this.loadTickets();
          alert('Ticket deleted successfully!');
        },
        error: (err) => {
          console.error('Delete error:', err);
          // Fallback: remove from local data if API fails
          this.tickets = this.tickets.filter(t => t.id !== ticket.id);
          alert('Ticket deleted locally (API unavailable)');
        }
      });
    }
  }

  getUniquePassengers(): number {
    return new Set(this.tickets.map(t => t.passenger_name)).size;
  }
}

