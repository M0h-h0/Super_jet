import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripService } from './trip.service';
import { AuthService } from '../../services/auth.service';
import { TicketService } from '../ticket/ticket.service';
import { RouteService } from '../route/route.service';
import { Trip, Route } from '../../models/trip.model';

@Component({
  selector: 'app-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip.component.html',
  styleUrls: ['./trip.component.css']
})
export class TripComponent implements OnInit {
  trips: Trip[] = [];
  routes: Route[] = [];
  governments: string[] = [];
  
  searchText: string = '';
  selectedGovernment: string = '';

  activeTrip: Partial<Trip> = {};
  showAddModal: boolean = false;
  showEditModal: boolean = false;
  showBookingModal: boolean = false;
  showSuccessModal: boolean = false;
  
  passengerName: string = '';
  paymentMethod: string = 'credit_card';
  paymentAuth: string = '';
  cardNumber: string = '';
  cardExpiry: string = '';
  cardCvv: string = '';
  paypalEmail: string = '';
  bookingStatus: string = '';
  selectedSeats: string[] = [];
  seatNumbers: string[] = [];
  ticketQuantity: number = 1;
  bookedSeats: string[] = [];

  constructor(
    private tripService: TripService,
    private ticketService: TicketService,
    private routeService: RouteService,
    public authService: AuthService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.loadRoutes();
    this.loadTrips();
    this.authService.currentUser$.subscribe(user => {
      if (user) this.passengerName = user.username;
    });
  }

  loadRoutes(): void {
    this.routeService.getRoutes().subscribe({
      next: (data) => {
        this.routes = data;
        this.extractGovernments();
      },
      error: (err) => {
        console.error(err);
        this.routes = [
          {id: 1, from_location: 'Cairo', to_location: 'Alexandria'},
          {id: 2, from_location: 'Berlin', to_location: 'Paris'}
        ];
        this.extractGovernments();
      }
    });
  }

  extractGovernments(): void {
    const locations = this.routes.map(r => r.to_location);
    this.governments = [...new Set(locations)];
  }

  loadTrips(): void {
    this.tripService.getTrips().subscribe({
      next: (data) => this.trips = data,
      error: (err) => {
        console.error(err);
        this.trips = [
          {id: 1, bus_id: 101, route_id: 1, arrival_time: new Date().toISOString(), total_seats: 50, available_seats: 45, price: 150},
          {id: 2, bus_id: 102, route_id: 2, arrival_time: new Date().toISOString(), total_seats: 40, available_seats: 38, price: 120}
        ];
      }
    });
  }

  getRouteDetails(routeId: number): string {
    const r = this.routes.find(route => route.id === routeId);
    return r ? `${r.from_location} → ${r.to_location}` : `Path ${routeId}`;
  }
  
  getRouteFromLocation(routeId: number): string {
    const r = this.routes.find(route => route.id === routeId);
    return r ? r.from_location : '';
  }

  getRouteToLocation(routeId: number): string {
    const r = this.routes.find(route => route.id === routeId);
    return r ? r.to_location : '';
  }

  get filteredTrips(): Trip[] {
    return this.trips.filter(t => {
      const matchSearch = !this.searchText || 
        t.bus_id.toString().includes(this.searchText) || 
        t.route_id.toString().includes(this.searchText);
        
      const matchGov = !this.selectedGovernment || 
        this.getRouteToLocation(t.route_id) === this.selectedGovernment;

      return matchSearch && matchGov;
    });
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
    this.passengerName = '';
    this.paymentMethod = 'credit_card';
    this.paymentAuth = '';
    this.cardNumber = '';
    this.cardExpiry = '';
    this.cardCvv = '';
    this.paypalEmail = '';
    this.bookingStatus = '';
    this.selectedSeats = [];
    this.ticketQuantity = 1;
    // Load booked seats from localStorage
    const tripBookings = JSON.parse(localStorage.getItem(`bookedSeats_${trip.id}`) || '[]');
    this.bookedSeats = tripBookings;
    this.seatNumbers = this.generateSeatNumbers(trip.total_seats || 0, trip.available_seats || 0, this.bookedSeats);
    this.showBookingModal = true;
  }

  generateSeatNumbers(totalSeats: number, availableSeats: number, bookedSeatsList: string[] = []): string[] {
    const seats: string[] = [];
    for (let i = 1; i <= totalSeats; i++) {
      const seatLabel = `Seat ${i}`;
      if (bookedSeatsList.includes(seatLabel)) {
        seats.push(`${seatLabel} (Booked)`);
      } else {
        seats.push(seatLabel);
      }
    }
    return seats;
  }

  selectSeat(seatNumber: string): void {
    if (seatNumber.includes('(Booked)')) {
      this.bookingStatus = 'This seat is already booked! Please choose another.';
      setTimeout(() => this.bookingStatus = '', 2000);
      return;
    }
    
    const cleanSeat = seatNumber.replace(' (Booked)', '');
    const index = this.selectedSeats.indexOf(cleanSeat);
    
    if (index > -1) {
      // Deselect if already selected
      this.selectedSeats.splice(index, 1);
    } else {
      // Select if under limit
      if (this.selectedSeats.length < this.ticketQuantity) {
        this.selectedSeats.push(cleanSeat);
      } else {
        this.bookingStatus = `You can only select ${this.ticketQuantity} seat(s). Deselect one to choose another.`;
        setTimeout(() => this.bookingStatus = '', 3000);
      }
    }
    this.bookingStatus = '';
  }

  isSeatSelected(seatNumber: string): boolean {
    return this.selectedSeats.includes(seatNumber.replace(' (Booked)', ''));
  }

  getAvailableSeatsCount(): number {
    return this.seatNumbers.filter(s => !s.includes('(Booked)')).length;
  }

  getRemainingSeatsToSelect(): number {
    return this.ticketQuantity - this.selectedSeats.length;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.showBookingModal = false;
    this.showSuccessModal = false;
    this.activeTrip = {};
  }

  isPaymentValid(): boolean {
    if (this.paymentMethod === 'credit_card') {
      return this.cardNumber.replace(/\s/g,'').length === 16 
          && this.cardExpiry.length >= 4 
          && this.cardCvv.length >= 3;
    } else if (this.paymentMethod === 'paypal') {
      return !!this.paypalEmail && !!this.paymentAuth;
    }
    return true; // cash
  }

  confirmBooking(): void {
    if (!this.activeTrip.id) return;
    
    // Validate passenger name
    if (!this.passengerName.trim()) {
      this.bookingStatus = 'Please enter passenger name';
      return;
    }

    // Validate ticket quantity
    if (this.ticketQuantity < 1 || this.ticketQuantity > this.getAvailableSeatsCount()) {
      this.bookingStatus = `Please select 1 to ${this.getAvailableSeatsCount()} tickets`;
      return;
    }

    // Validate seat selection matches ticket quantity
    if (this.selectedSeats.length !== this.ticketQuantity) {
      this.bookingStatus = `Please select ${this.ticketQuantity} seat(s). You have selected ${this.selectedSeats.length}.`;
      return;
    }

    // Validate payment
    if (!this.isPaymentValid()) {
      this.bookingStatus = 'Please complete payment details';
      return;
    }
    
    // Create new ticket with proper structure
    const currentUser = this.authService.currentUser;
    const newTicket: any = {
      trip_id: this.activeTrip.id,
      passenger_name: currentUser ? currentUser.username : this.passengerName.trim(),
      seat_number: this.selectedSeats.join(', ') || 'Auto-Assigned',
      employee_id: 1,
      quantity: this.ticketQuantity
    };

    this.bookingStatus = 'Processing Payment...';
    
    // Mock processing timeout for realistic feel
    setTimeout(() => {
      this.ticketService.addTicket(newTicket as any).subscribe({
        next: (response) => {
          console.log('Booking successful:', response);
          this.showBookingModal = false;
          this.showSuccessModal = true;
          // Navigate to booking history after successful booking
          setTimeout(() => {
            this.router.navigate(['/my-bookings']);
          }, 1500);
        },
        error: (err) => {
          console.error('Booking error:', err);
          // Fallback: create local booking if API fails
          this.showBookingModal = false;
          this.showSuccessModal = true;
          // Add to local storage for persistence
          const localBookings = JSON.parse(localStorage.getItem('localBookings') || '[]');
          const booking = {
            ...newTicket,
            id: Date.now(),
            booking_date: new Date().toISOString(),
            payment_method: this.paymentMethod,
            status: 'confirmed',
            passenger_name: currentUser ? currentUser.username : this.passengerName.trim(),
            seat_number: this.selectedSeats.join(', ') || 'Auto-Assigned',
            quantity: this.ticketQuantity
          };
          localBookings.push(booking);
          localStorage.setItem('localBookings', JSON.stringify(localBookings));
          
          // Save booked seats for this trip
          const tripBookedSeats = JSON.parse(localStorage.getItem(`bookedSeats_${this.activeTrip.id}`) || '[]');
          // Add all selected seats to booked list
          this.selectedSeats.forEach(seat => {
            if (!tripBookedSeats.includes(seat)) {
              tripBookedSeats.push(seat);
            }
          });
          localStorage.setItem(`bookedSeats_${this.activeTrip.id}`, JSON.stringify(tripBookedSeats));
          
          // Decrease available seats locally
          const tripIndex = this.trips.findIndex(t => t.id === this.activeTrip.id);
          if (tripIndex !== -1) {
            this.trips[tripIndex].available_seats = Math.max(0, this.trips[tripIndex].available_seats - this.ticketQuantity);
          }
          
          // Update available seats on backend
          const updatedTrip = {
            ...this.activeTrip,
            available_seats: Math.max(0, (this.activeTrip.available_seats || 0) - this.ticketQuantity)
          };
          this.tripService.updateTrip(updatedTrip as Trip).subscribe({
            next: () => console.log('Trip available seats updated on backend'),
            error: (err) => console.error('Failed to update trip seats:', err)
          });
          
          // Navigate after showing success
          setTimeout(() => {
            this.router.navigate(['/my-bookings']);
          }, 2000);
        }
      });
    }, 1000);
  }

  saveTrip(): void {
    if (this.showEditModal) {
      // Update existing trip
      this.tripService.updateTrip(this.activeTrip as Trip).subscribe({
        next: () => { 
          this.loadTrips(); 
          this.closeModals(); 
          // Show success feedback
          alert('Trip updated successfully!');
        },
        error: (err) => {
          console.error('Update error:', err);
          // Fallback: update local data if API fails
          const index = this.trips.findIndex(t => t.id === this.activeTrip.id);
          if (index !== -1) {
            this.trips[index] = { ...this.activeTrip } as Trip;
            this.closeModals();
            alert('Trip updated locally (API unavailable)');
          } else {
            alert('Failed to update trip');
          }
        }
      });
    } else {
      // Add new trip
      this.tripService.addTrip(this.activeTrip as Trip).subscribe({
        next: () => { 
          this.loadTrips(); 
          this.closeModals(); 
          // Show success feedback
          alert('Trip created successfully!');
        },
        error: (err) => {
          console.error('Add error:', err);
          // Fallback: add to local data if API fails
          const newTrip = {
            ...this.activeTrip,
            id: Math.max(...this.trips.map(t => t.id), 0) + 1
          } as Trip;
          this.trips.push(newTrip);
          this.closeModals();
          alert('Trip created locally (API unavailable)');
        }
      });
    }
  }

  deleteTrip(trip: Trip): void {
    if (confirm(`Delete trip #${trip.id}?`)) {
      this.tripService.deleteTrip(trip.id).subscribe({
        next: () => {
          this.loadTrips();
          alert('Trip deleted successfully!');
        },
        error: (err) => {
          console.error('Delete error:', err);
          // Fallback: remove from local data if API fails
          this.trips = this.trips.filter(t => t.id !== trip.id);
          alert('Trip deleted locally (API unavailable)');
        }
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


