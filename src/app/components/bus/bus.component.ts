import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BusService } from './bus.service';
import { AuthService } from '../../services/auth.service';
import { Bus } from '../../models/trip.model';

@Component({
  selector: 'app-bus',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bus.component.html',
  styleUrls: ['./bus.component.css']
})
export class BusComponent implements OnInit {
  buses: Bus[] = [];
  filteredBuses: Bus[] = [];
  searchText: string = '';

  activeBus: Partial<Bus> = {};
  showAddModal: boolean = false;
  showEditModal: boolean = false;

  constructor(
    private busService: BusService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadBuses();
  }

  loadBuses(): void {
    this.busService.getBuses().subscribe({
      next: (data) => {
        this.buses = data;
        this.filterBuses();
      },
      error: (error) => {
        console.error('Error loading buses:', error);
        // Fallback for demo
        this.buses = [
          {"id":1,"plate_number":"ABC123","marque":"Mercedes","type":"Coach","capacity":50,"total_seats":50,"available_seats":45},
          {"id":2,"plate_number":"DEF456","marque":"Volvo","type":"MiniBus","capacity":30,"total_seats":30,"available_seats":25}
        ];
        this.filterBuses();
      }
    });
  }

  filterBuses(): void {
    if (!this.searchText) {
      this.filteredBuses = this.buses;
    } else {
      const searchLower = this.searchText.toLowerCase();
      this.filteredBuses = this.buses.filter(bus =>
        bus.plate_number.toLowerCase().includes(searchLower) ||
        bus.marque.toLowerCase().includes(searchLower) ||
        bus.type.toLowerCase().includes(searchLower)
      );
    }
  }

  openAddModal(): void {
    this.activeBus = { type: 'Coach', capacity: 30 };
    this.showAddModal = true;
  }

  openEditModal(bus: Bus): void {
    this.activeBus = { ...bus };
    this.showEditModal = true;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.activeBus = {};
  }

  saveBus(): void {
    if (this.showEditModal) {
      // Update existing bus
      this.busService.updateBus(this.activeBus as Bus).subscribe({
        next: () => {
          this.loadBuses();
          this.closeModals();
          alert('Bus updated successfully!');
        },
        error: (err) => {
          console.error('Update error:', err);
          // Fallback: update local data if API fails
          const index = this.buses.findIndex(b => b.id === this.activeBus.id);
          if (index !== -1) {
            this.buses[index] = { ...this.activeBus } as Bus;
            this.closeModals();
            alert('Bus updated locally (API unavailable)');
          } else {
            alert('Failed to update bus');
          }
        }
      });
    } else {
      // Add new bus
      this.busService.addBus(this.activeBus as Bus).subscribe({
        next: () => {
          this.loadBuses();
          this.closeModals();
          alert('Bus created successfully!');
        },
        error: (err) => {
          console.error('Add error:', err);
          // Fallback: add to local data if API fails
          const newBus = {
            ...this.activeBus,
            id: Math.max(...this.buses.map(b => b.id), 0) + 1
          } as Bus;
          this.buses.push(newBus);
          this.filterBuses();
          this.closeModals();
          alert('Bus created locally (API unavailable)');
        }
      });
    }
  }

  deleteBus(bus: Bus): void {
    if (confirm(`Are you sure you want to delete bus ${bus.plate_number}?`)) {
      this.busService.deleteBus(bus.id).subscribe({
        next: () => {
          this.loadBuses();
          alert('Bus deleted successfully!');
        },
        error: (err) => {
          console.error('Delete error:', err);
          // Fallback: remove from local data if API fails
          this.buses = this.buses.filter(b => b.id !== bus.id);
          this.filterBuses();
          alert('Bus deleted locally (API unavailable)');
        }
      });
    }
  }

  getCoachCount(): number {
    return this.buses.filter(bus => bus.type === 'Coach').length;
  }

  getTotalCapacity(): number {
    return this.buses.reduce((total, bus) => total + bus.capacity, 0);
  }

  getTypeCount(type: string): number {
    return this.buses.filter(bus => bus.type === type).length;
  }
}

