import { Component, inject } from '@angular/core';
import { CreateFlight, Flight, FlightService } from '../../services/flight-service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Time } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-flight',
  imports: [FormsModule],
  templateUrl: './add-flight.html',
  styleUrl: './add-flight.css',
})
export class AddFlight {
  // flightId!: string;
  source!: string;
  destination!: string;
  departureDate!: Date;
  departureTime!: Time;

  flightService =inject(FlightService);
  router =inject(Router);

  addFlights$(
  // flightId: string,
  source: string,
  destination: string,
  departureDate: Date,
  departureTime: Time,
): void {

  const newFlight: CreateFlight = {
    // flightId: Number(flightId),
    source: source,
    destination: destination,
    departureDate: departureDate,
    departureTime: departureTime
  };

  this.flightService.addFlight(newFlight).subscribe({
    next: () => {
      console.log("Flight added successfully");
      this.router.navigate(['/show-flights']);
    }
  });
}

  // addFlight(id:string, source:string, destination:string, deptDate:string, depTime:string){
  //   this.flightService.addFlight(Number(id),source,destination,deptDate,depTime);

  //   this.router.navigate(['/show-flights']);
  // }

}
