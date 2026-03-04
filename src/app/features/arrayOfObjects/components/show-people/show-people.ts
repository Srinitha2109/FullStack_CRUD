import { Component, inject } from '@angular/core';
import { PeopleService } from '../../services/people-service';
import { RemovePeople } from '../remove-people/remove-people';
import { EditPeople } from '../edit-people/edit-people';
import { Router } from '@angular/router';

@Component({
  selector: 'app-show-people',
  imports: [],
  templateUrl: './show-people.html',
  styleUrl: './show-people.css',
})
export class ShowPeople {
  private peopleService=inject(PeopleService);
  private router = inject(Router);
  getPeople(){
    return this.peopleService.getPeople();
  }

  removePeople(id:number){
    this.peopleService.removePerson(id);
  }

  editPerson(id:number){
    this.router.navigate(['/edit',id]);
    // this.peopleService.editPerson(id,'',0);
  }
}
