import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TicketService } from '../ticket/ticket.service';
import { AuthService } from '../../services/auth.service';
import { TripService } from '../trip/trip.service';
import { forkJoin } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './my-bookings.component.html',
  styleUrls: ['./my-bookings.component.css']
})
export class MyBookingsComponent implements OnInit {
  bookings: any[] = [];
  username: string = '';
  loading: boolean = true;

  constructor(
    private ticketService: TicketService,
    private authService: AuthService,
    private tripService: TripService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.updateUsername();
    this.loadMyBookings();
    // Auto-refresh when user navigates to this page
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        if (event.url === '/my-bookings') {
          this.updateUsername();
          this.loadMyBookings();
        }
      });
  }

  updateUsername(): void {
    const user = this.authService.currentUser;
    this.username = user?.username || localStorage.getItem('username') || '';
    console.log('MyBookings - Username:', this.username);
  }

  loadMyBookings(): void {
    this.loading = true;
    console.log('Loading bookings for user:', this.username);
    
    // Always load local bookings first for immediate display
    const localBookings = JSON.parse(localStorage.getItem('localBookings') || '[]');
    console.log('All local bookings:', localBookings);
    
    // If no username, show all local bookings or prompt login
    if (!this.username) {
      this.bookings = localBookings;
      this.loading = false;
      return;
    }
    
    const userLocalBookings = localBookings.filter((b: any) => b.passenger_name === this.username);
    console.log('User local bookings:', userLocalBookings);
    
    forkJoin({
      tickets: this.ticketService.getTickets(),
      trips: this.tripService.getTrips()
    }).subscribe({
      next: ({tickets, trips}) => {
        const userTickets = tickets.filter(t => t.passenger_name === this.username);
        console.log('API user tickets:', userTickets);
        
        // Combine API tickets with local bookings
        const allBookings = [...userLocalBookings, ...userTickets.map(ticket => {
          const tripDetails = trips.find(tr => tr.id === ticket.trip_id);
          return {
            ...ticket,
            tripDetails: tripDetails || null
          };
        })];
        
        // Remove duplicates by ID
        const uniqueBookings = allBookings.filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);
        
        this.bookings = uniqueBookings;
        this.loading = false;
        console.log('Final bookings:', this.bookings);
      },
      error: (err) => {
        console.error('API error, loading local bookings:', err);
        // Show local bookings only
        this.tripService.getTrips().subscribe({
          next: (trips) => {
            this.bookings = userLocalBookings.map((booking: any) => {
              const tripDetails = trips.find(tr => tr.id === booking.trip_id);
              return {
                ...booking,
                tripDetails: tripDetails || null
              };
            });
            this.loading = false;
          },
          error: () => {
            this.bookings = userLocalBookings;
            this.loading = false;
          }
        });
      }
    });
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString() + ' ' + new Date(dateString).toLocaleTimeString();
  }
}
