import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CountryService } from './country.service';
import { AuthService } from '../../services/auth.service';

export interface Country {
  id: number;
  country_name: string;
}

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
      this.countryService.updateCountry(this.activeCountry as Country).subscribe({
        next: () => { this.loadCountries(); this.closeModals(); },
        error: (err) => console.error(err)
      });
    } else {
      this.countryService.addCountry(this.activeCountry as Country).subscribe({
        next: () => { this.loadCountries(); this.closeModals(); },
        error: (err) => console.error(err)
      });
    }
  }

  deleteCountry(country: Country): void {
    if (confirm(`Delete ${country.country_name}?`)) {
      this.countryService.deleteCountry(country.id).subscribe({
        next: () => this.loadCountries(),
        error: (err) => console.error(err)
      });
    }
  }
}

