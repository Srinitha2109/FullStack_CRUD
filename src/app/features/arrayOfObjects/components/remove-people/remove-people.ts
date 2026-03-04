import { Component, inject } from '@angular/core';
import { PeopleService } from '../../services/people-service';

@Component({
  selector: 'app-remove-people',
  imports: [],
  templateUrl: './remove-people.html',
  styleUrl: './remove-people.css',
})
export class RemovePeople {
  private peopleService=inject(PeopleService);
  removePerson(id:number){
    this.peopleService.removePerson(id);
  }
}
