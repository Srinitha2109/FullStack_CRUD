import { Component, inject, Input } from '@angular/core';
import { FlightService } from '../../services/flight-service';

@Component({
  selector: 'app-remove-flight',
  imports: [],
  templateUrl: './remove-flight.html',
  styleUrl: './remove-flight.css',
})
export class RemoveFlight {
  @Input() flightId!:number;
  private flightService = inject(FlightService);
  // removeFlight():void{
  //   this.flightService.removeFlightById(this.flightId);
  //   // this.flightService.getAllFLights();
  // }

 removeFlight(): void {
  this.flightService.removeFlightById(this.flightId)
    .subscribe({
      next: () => {
        console.log("Flight deleted successfully");
        this.flightService.getAllFlights();
      },
      error: (err) => {
        console.error("Delete failed", err);
      }
    });
 }
  // private flightService = inject(FlightService);

  // removeFlight(id:number){
  //   this.flightService.removeFlightById(id);
  // }
}
