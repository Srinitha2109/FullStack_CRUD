import { Component, inject, OnInit } from '@angular/core';
import { PeopleService } from '../../services/people-service';
import { NamesService } from '../../../names/services/names-service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-people',
  imports: [FormsModule],
  templateUrl: './edit-people.html',
  styleUrl: './edit-people.css',
})
export class EditPeople implements OnInit {
   name:string = '';
   id:number = 0;
   age:number = 0;
   router = inject(Router);
  private route=inject(ActivatedRoute);
  private peopleService=inject(PeopleService);
  
  ngOnInit(): void {
      this.route.paramMap.subscribe((paramMap)=>{
        const id = paramMap.get('id');
        alert('Id:'+id);
        const person = this.peopleService.getPersonById(Number(id));
        if(person){ 
          this.id = person.id;
          this.name = person.name;
          this.age = person.age;
        }
      });
  }
  updatePerson(){
    this.peopleService.updatePerson(this.id,{id:this.id,name:this.name,age:this.age});
    this.router.navigate(['/show-people']);
  }
  // editPersonById(id:string,name:string,age:string){
  //   this.peopleService.editPersonById(Number(id),name,Number(age));
  // }



}
