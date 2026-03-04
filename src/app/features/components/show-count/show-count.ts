import { Component, inject } from '@angular/core';
import { CounterService } from '../../services/counter-service';

@Component({
  selector: 'app-show-count',
  imports: [],
  templateUrl: './show-count.html',
  styleUrl: './show-count.css',
})
export class ShowCount {
  //it is clean architecture approach to inject service in component using inject() function instead of constructor injection
  private counterService:CounterService = inject(CounterService);

  showCount() {
    return this.counterService.showCount();
  }

}
