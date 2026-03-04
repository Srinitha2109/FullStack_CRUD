import { Component, inject } from '@angular/core';
import { PeopleService } from '../../services/people-service';

@Component({
  selector: 'app-add-people',
  imports: [],
  templateUrl: './add-people.html',
  styleUrl: './add-people.css',
})
export class AddPeople {
  private peopleService=inject(PeopleService);
  addPerson(id:string,name:string,age:string){
    this.peopleService.addPerson(Number(id),name,Number(age));
  }
}
