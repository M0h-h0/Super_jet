import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BusService } from './bus.service';
import { AuthService } from '../../services/auth.service';

export interface Bus {
  id: number;
  plate_number: string;
  marque: string;
  type: string;
  capacity: number;
}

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
          {"id":1,"plate_number":"ABC123","marque":"Mercedes","type":"Coach","capacity":50},
          {"id":2,"plate_number":"DEF456","marque":"Volvo","type":"MiniBus","capacity":30}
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
      this.busService.updateBus(this.activeBus as Bus).subscribe({
        next: () => {
          this.loadBuses();
          this.closeModals();
        },
        error: (err) => console.error(err)
      });
    } else {
      this.busService.addBus(this.activeBus as Bus).subscribe({
        next: () => {
          this.loadBuses();
          this.closeModals();
        },
        error: (err) => console.error(err)
      });
    }
  }

  deleteBus(bus: Bus): void {
    if (confirm(`Are you sure you want to delete bus ${bus.plate_number}?`)) {
      this.busService.deleteBus(bus.id).subscribe({
        next: () => this.loadBuses(),
        error: (err) => console.error(err)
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

