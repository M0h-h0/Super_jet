import { Routes } from '@angular/router';
import { BusComponent } from './components/bus/bus.component';
import { CountryComponent } from './components/country/country.component';
import { RouteComponent } from './components/route/route.component';
import { TripComponent } from './components/trip/trip.component';
import { TicketComponent } from './components/ticket/ticket.component';
import { LoginComponent } from './components/login/login.component';
import { MyBookingsComponent } from './components/my-bookings/my-bookings.component';
import { ProfileComponent } from './components/profile/profile.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'bus', component: BusComponent },
  { path: 'country', component: CountryComponent },
  { path: 'route', component: RouteComponent },
  { path: 'trip', component: TripComponent },
  { path: 'ticket', component: TicketComponent },
  { path: 'my-bookings', component: MyBookingsComponent },
  { path: 'profile', component: ProfileComponent },
];


