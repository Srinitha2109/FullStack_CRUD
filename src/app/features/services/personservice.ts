import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
   public people = [
    { id: 1, fname: 'John', age: 30,lname: 'Doe' },
    { id: 2, fname: 'Jane', age: 25,lname: 'Brown' },
    { id: 3, fname: 'Bob', age: 40 ,lname: 'Purple' },
  ];
  removePerson(id:number){
    this.people=this.people.filter(p=>p.id!==id);
  }
  addPerson(p:{id:number,fname:string,lname:string,age:number}){
    console.log("Adding person",p);
    this.people.push(p);
    console.log("People after adding",this.people);
  }
  findAll(){
    console.log("Finding all people",this.people);
    return this.people;

  }
}