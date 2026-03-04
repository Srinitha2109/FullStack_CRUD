import { Component, inject } from '@angular/core';
import { CounterService } from '../../services/counter-service';

@Component({
  selector: 'app-increment',
  imports: [],
  templateUrl: './increment.html',
  styleUrl: './increment.css',
})
export class Increment {
private counterService:CounterService = inject(CounterService);

increment(){
  this.counterService.increment();
}
}
