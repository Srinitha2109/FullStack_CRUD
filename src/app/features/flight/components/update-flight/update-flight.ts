import { Component, inject, OnInit } from '@angular/core';
import { Flight, FlightService } from '../../services/flight-service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-flight',
  imports: [FormsModule],
  templateUrl: './update-flight.html',
  styleUrl: './update-flight.css',
})
export class UpdateFlight implements OnInit {
  private flightService=inject(FlightService);
  private router=inject(Router);
  private route=inject(ActivatedRoute);
  
  flight:Flight={
    flightId:0,
    source:'',
    destination:'',
    departureTime:'' as any,
    departureDate:new Date()
  };

  ngOnInit(): void {
    const id=Number(this.route.snapshot.paramMap.get('id'));
    this.flightService.getFlightById(id).subscribe({
      next:(data)=>this.flight=data,
      error:(err)=>console.error('Failed to load flight',err)
    });
  }

  updateFlight(): void {
    this.flightService.updateFlight(this.flight.flightId, this.flight).subscribe({
      next: () => {
        this.router.navigate(['/show-flights']);
      },
      error: (err) => {
        console.error("Update failed", err);
      }
    });
  }
}
