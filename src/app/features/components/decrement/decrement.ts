import { Component, inject } from '@angular/core';
import { CounterService } from '../../services/counter-service';

@Component({
  selector: 'app-decrement',
  imports: [],
  templateUrl: './decrement.html',
  styleUrl: './decrement.css',
})
export class Decrement {
private counterService:CounterService = inject(CounterService);

decrement(){
  this.counterService.decrement();
}
}
