import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PeopleService {
  public people=[
    {id:1,name:'Srinitha',age:22},
    {id:2,name:'Harini',age:23},
    {id:3,name:'Vyomika',age:1},
    {id:4,name:'Harika',age:29}
  ];
  getPeople(){
    return this.people; 
  }

  addPerson(id:number,name:string,age:number){
    this.people.push({id,name,age});
  } 

  removePerson(id:number){
    const index = this.people.findIndex(person => person.id === id);
    this.people.splice(index,1);
  }

  editPerson(id:number,name:string,age:number){
    const index = this.people.findIndex(person => person.id === id);
    this.people[index]={id,name,age};
  }

  updatePerson(id:number,personDetails:{id:number,name:string,age:number}){
    const index = this.people.findIndex(person => person.id === id);
    if(index !== -1){
      this.people[index]=personDetails;
    }
    else{
      throw new Error(`Person with id ${id} not found`);
    }
  }

  getPersonNameById(id:number){
    const person = this.people.find(p => p.id === id);
    return person ? person.name : null;
  }
  
  getPersonById(id:number){
    return this.people.find(person => person.id === id);
  }
  
  editPersonById(id:number,name:string,age:number){
    const person = this.people.find(p => p.id === id);
    if(person){
      person.name=name;
      person.age=age;
    }

  }

}
