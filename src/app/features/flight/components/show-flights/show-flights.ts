import { Component, inject, OnInit } from '@angular/core';
import { Flight, FlightService } from '../../services/flight-service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs/internal/Observable';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RemoveFlight } from '../remove-flight/remove-flight';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-show-flights',
  imports: [AsyncPipe, RemoveFlight, CommonModule],
  templateUrl: './show-flights.html',
  styleUrl: './show-flights.css',
})

export class ShowFlights implements OnInit {
 
  private fService:FlightService=inject(FlightService);
  private router=inject(Router);
  public flights$!:Observable<Flight[]>
  
  ngOnInit(): void {
    this.flights$=this.fService.getAllFlights(); 
  }

  editFlight(id:number){
    this.router.navigate(['/update-flight',id]);
  }
  
}
