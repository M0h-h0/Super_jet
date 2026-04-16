import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TripService } from './trip.service';
import { AuthService } from '../../services/auth.service';
import { TicketService } from '../ticket/ticket.service';

export interface Trip {
  id: number;
  bus_id: number;
  route_id: number;
  arrival_time: string;
}

@Component({
  selector: 'app-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip.component.html',
  styleUrls: ['./trip.component.css']
})
export class TripComponent implements OnInit {
  trips: Trip[] = [];
  searchText: string = '';

  activeTrip: Partial<Trip> = {};
  showAddModal: boolean = false;
  showEditModal: boolean = false;
  showBookingModal: boolean = false;
  passengerName: string = '';
  bookingStatus: string = '';

  constructor(
    private tripService: TripService,
    private ticketService: TicketService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadTrips();
    this.authService.currentUser$.subscribe(user => {
      if (user) this.passengerName = user.username;
    });
  }

  loadTrips(): void {
    this.tripService.getTrips().subscribe({
      next: (data) => this.trips = data,
      error: (err) => {
        console.error(err);
        this.trips = [
          {id: 1, bus_id: 101, route_id: 1, arrival_time: new Date().toISOString()},
          {id: 2, bus_id: 102, route_id: 2, arrival_time: new Date().toISOString()}
        ];
      }
    });
  }

  get filteredTrips(): Trip[] {
    if (!this.searchText) return this.trips;
    const s = this.searchText.toLowerCase();
    return this.trips.filter(t => 
      t.bus_id.toString().includes(s) || 
      t.route_id.toString().includes(s)
    );
  }

  openAddModal(): void {
    this.activeTrip = { arrival_time: new Date().toISOString().substring(0, 16) };
    this.showAddModal = true;
  }

  openEditModal(trip: Trip): void {
    this.activeTrip = { ...trip };
    if (this.activeTrip.arrival_time) {
      this.activeTrip.arrival_time = this.activeTrip.arrival_time.substring(0, 16);
    }
    this.showEditModal = true;
  }

  openBookingModal(trip: Trip): void {
    this.activeTrip = trip;
    this.showBookingModal = true;
    this.bookingStatus = '';
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.showBookingModal = false;
    this.activeTrip = {};
  }

  confirmBooking(): void {
    if (!this.activeTrip.id) return;
    
    const newTicket = {
      trip_id: this.activeTrip.id,
      passenger_name: this.passengerName,
      seat_number: 'Auto-Assigned',
      id: 0 // Backend generates ID
    };

    this.bookingStatus = 'Processing...';
    this.ticketService.addTicket(newTicket as any).subscribe({
      next: () => {
        this.bookingStatus = 'Success! Your trip is booked.';
        setTimeout(() => this.closeModals(), 2000);
      },
      error: (err) => {
        console.error(err);
        this.bookingStatus = 'Booking failed. Please try again.';
      }
    });
  }

  saveTrip(): void {
    if (this.showEditModal) {
      this.tripService.updateTrip(this.activeTrip as Trip).subscribe({
        next: () => { this.loadTrips(); this.closeModals(); },
        error: (err) => console.error(err)
      });
    } else {
      this.tripService.addTrip(this.activeTrip as Trip).subscribe({
        next: () => { this.loadTrips(); this.closeModals(); },
        error: (err) => console.error(err)
      });
    }
  }

  deleteTrip(trip: Trip): void {
    if (confirm(`Delete trip #${trip.id}?`)) {
      this.tripService.deleteTrip(trip.id).subscribe({
        next: () => this.loadTrips(),
        error: (err) => console.error(err)
      });
    }
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  }

  getUniqueBuses(): number {
    return new Set(this.trips.map(t => t.bus_id)).size;
  }
}

