import { Component, inject } from '@angular/core';
import { Flight, FlightService } from '../../services/flight-service';
import { FormsModule } from '@angular/forms';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Observable, Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, catchError, tap, finalize, timeout } from 'rxjs/operators';

@Component({
  selector: 'app-search-flights',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './search-flights.html',
  styleUrls: ['./search-flights.css'],
})
export class SearchFlights {
  private flightService = inject(FlightService);

  source: string = '';
  destination: string = '';
  departureDate: string = '';
  flights: Flight[] | null = null;
  isSearching: boolean = false;

  onSearch() {
    if (this.source && this.destination) {
      console.log(`Starting search: ${this.source} -> ${this.destination}`);
      this.isSearching = true;
      this.flights = null;

      const encodedSource = encodeURIComponent(this.source);
      const encodedDest = encodeURIComponent(this.destination);

      this.flightService.searchFlights(encodedSource, encodedDest).subscribe({
        next: (data) => {
          console.log('Search results received:', data);
          this.flights = data;
          this.isSearching = false;
        },
        error: (err) => {
          console.error('Search failed or timed out:', err);
          this.flights = [];
          this.isSearching = false;
        }
      });
    }
  }

  trackByFlight(index: number, flight: Flight) {
    return flight.flightId;
  }
}
