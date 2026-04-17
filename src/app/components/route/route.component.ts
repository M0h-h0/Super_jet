import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouteService } from './route.service';
import { AuthService } from '../../services/auth.service';
import { Route } from '../../models/trip.model';

@Component({
  selector: 'app-route',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './route.component.html',
  styleUrls: ['./route.component.css']
})
export class RouteComponent implements OnInit {
  routes: Route[] = [];
  searchText: string = '';

  activeRoute: Partial<Route> = {};
  showAddModal: boolean = false;
  showEditModal: boolean = false;

  constructor(
    private routeService: RouteService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadRoutes();
  }

  loadRoutes(): void {
    this.routeService.getRoutes().subscribe({
      next: (data) => this.routes = data,
      error: (err) => {
        console.error(err);
        this.routes = [
          {id: 1, from_location: 'Cairo', to_location: 'Alexandria'},
          {id: 2, from_location: 'Berlin', to_location: 'Paris'}
        ];
      }
    });
  }

  get filteredRoutes(): Route[] {
    if (!this.searchText) return this.routes;
    const s = this.searchText.toLowerCase();
    return this.routes.filter(r => 
      r.from_location.toLowerCase().includes(s) || 
      r.to_location.toLowerCase().includes(s)
    );
  }

  openAddModal(): void {
    this.activeRoute = {};
    this.showAddModal = true;
  }

  openEditModal(route: Route): void {
    this.activeRoute = { ...route };
    this.showEditModal = true;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.activeRoute = {};
  }

  saveRoute(): void {
    if (this.showEditModal) {
      // Update existing route
      this.routeService.updateRoute(this.activeRoute as Route).subscribe({
        next: () => {
          this.loadRoutes();
          this.closeModals();
          alert('Route updated successfully!');
        },
        error: (err) => {
          console.error('Update error:', err);
          // Fallback: update local data if API fails
          const index = this.routes.findIndex(r => r.id === this.activeRoute.id);
          if (index !== -1) {
            this.routes[index] = { ...this.activeRoute } as Route;
            this.closeModals();
            alert('Route updated locally (API unavailable)');
          } else {
            alert('Failed to update route');
          }
        }
      });
    } else {
      // Add new route
      this.routeService.addRoute(this.activeRoute as Route).subscribe({
        next: () => {
          this.loadRoutes();
          this.closeModals();
          alert('Route created successfully!');
        },
        error: (err) => {
          console.error('Add error:', err);
          // Fallback: add to local data if API fails
          const newRoute = {
            ...this.activeRoute,
            id: Math.max(...this.routes.map(r => r.id), 0) + 1
          } as Route;
          this.routes.push(newRoute);
          this.closeModals();
          alert('Route created locally (API unavailable)');
        }
      });
    }
  }

  deleteRoute(route: Route): void {
    if (confirm(`Delete route ${route.from_location} → ${route.to_location}?`)) {
      this.routeService.deleteRoute(route.id).subscribe({
        next: () => {
          this.loadRoutes();
          alert('Route deleted successfully!');
        },
        error: (err) => {
          console.error('Delete error:', err);
          // Fallback: remove from local data if API fails
          this.routes = this.routes.filter(r => r.id !== route.id);
          alert('Route deleted locally (API unavailable)');
        }
      });
    }
  }

  getUniqueFromLocations(): number {
    return new Set(this.routes.map(r => r.from_location)).size;
  }
}

