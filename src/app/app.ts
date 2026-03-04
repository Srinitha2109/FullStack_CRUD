import { Component, signal, ViewEncapsulation } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { ShowCount } from './features/components/show-count/show-count';
import { Increment } from './features/components/increment/increment';
import { Decrement } from './features/components/decrement/decrement';
import { AddNames } from './features/names/components/add-names/add-names';
import { ShowNames } from './features/names/components/show-names/show-names';
import { ShowPeople } from './features/arrayOfObjects/components/show-people/show-people';
import { AddPeople } from './features/arrayOfObjects/components/add-people/add-people';
import { ShowFlights } from './features/flight/components/show-flights/show-flights';
import { AddFlight } from './features/flight/components/add-flight/add-flight';
import { SearchFlights } from './features/flight/components/search-flights/search-flights';
// import { AddFlight } from './features/flight/components/add-flight/add-flight';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ShowFlights, AddFlight, SearchFlights],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  encapsulation: ViewEncapsulation.None
})
export class App {
  protected readonly title = signal('angulardemo');
}
