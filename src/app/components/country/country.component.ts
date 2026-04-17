import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CountryService } from './country.service';
import { AuthService } from '../../services/auth.service';
import { Country } from '../../models/trip.model';

@Component({
  selector: 'app-country',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.css']
})
export class CountryComponent implements OnInit {
  countries: Country[] = [];
  searchText: string = '';

  activeCountry: Partial<Country> = {};
  showAddModal: boolean = false;
  showEditModal: boolean = false;

  constructor(
    private countryService: CountryService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCountries();
  }

  loadCountries(): void {
    this.countryService.getCountries().subscribe({
      next: (data) => this.countries = data,
      error: (err) => {
        console.error(err);
        this.countries = [{id: 1, country_name: 'Egypt'}, {id: 2, country_name: 'France'}];
      }
    });
  }

  get filteredCountries(): Country[] {
    if (!this.searchText) return this.countries;
    return this.countries.filter(c => c.country_name.toLowerCase().includes(this.searchText.toLowerCase()));
  }

  openAddModal(): void {
    this.activeCountry = {};
    this.showAddModal = true;
  }

  openEditModal(country: Country): void {
    this.activeCountry = { ...country };
    this.showEditModal = true;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.activeCountry = {};
  }

  saveCountry(): void {
    if (this.showEditModal) {
      // Update existing country
      this.countryService.updateCountry(this.activeCountry as Country).subscribe({
        next: () => {
          this.loadCountries();
          this.closeModals();
          alert('Country updated successfully!');
        },
        error: (err) => {
          console.error('Update error:', err);
          // Fallback: update local data if API fails
          const index = this.countries.findIndex(c => c.id === this.activeCountry.id);
          if (index !== -1) {
            this.countries[index] = { ...this.activeCountry } as Country;
            this.closeModals();
            alert('Country updated locally (API unavailable)');
          } else {
            alert('Failed to update country');
          }
        }
      });
    } else {
      // Add new country
      this.countryService.addCountry(this.activeCountry as Country).subscribe({
        next: () => {
          this.loadCountries();
          this.closeModals();
          alert('Country created successfully!');
        },
        error: (err) => {
          console.error('Add error:', err);
          // Fallback: add to local data if API fails
          const newCountry = {
            ...this.activeCountry,
            id: Math.max(...this.countries.map(c => c.id), 0) + 1
          } as Country;
          this.countries.push(newCountry);
          this.closeModals();
          alert('Country created locally (API unavailable)');
        }
      });
    }
  }

  deleteCountry(country: Country): void {
    if (confirm(`Delete ${country.country_name}?`)) {
      this.countryService.deleteCountry(country.id).subscribe({
        next: () => {
          this.loadCountries();
          alert('Country deleted successfully!');
        },
        error: (err) => {
          console.error('Delete error:', err);
          // Fallback: remove from local data if API fails
          this.countries = this.countries.filter(c => c.id !== country.id);
          alert('Country deleted locally (API unavailable)');
        }
      });
    }
  }
}

