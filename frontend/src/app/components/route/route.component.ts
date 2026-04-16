import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouteService } from './route.service';
import { AuthService } from '../../services/auth.service';

export interface Route {
  id: number;
  from_location: string;
  to_location: string;
}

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
      this.routeService.updateRoute(this.activeRoute as Route).subscribe({
        next: () => { this.loadRoutes(); this.closeModals(); },
        error: (err) => console.error(err)
      });
    } else {
      this.routeService.addRoute(this.activeRoute as Route).subscribe({
        next: () => { this.loadRoutes(); this.closeModals(); },
        error: (err) => console.error(err)
      });
    }
  }

  deleteRoute(route: Route): void {
    if (confirm(`Delete route ${route.from_location} → ${route.to_location}?`)) {
      this.routeService.deleteRoute(route.id).subscribe({
        next: () => this.loadRoutes(),
        error: (err) => console.error(err)
      });
    }
  }

  getUniqueFromLocations(): number {
    return new Set(this.routes.map(r => r.from_location)).size;
  }
}

