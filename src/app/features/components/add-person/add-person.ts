// import { Component, inject } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { PersonService } from '../../services/personservice';

// @Component({
//   selector: 'app-addperson',
//   imports: [FormsModule],
//   templateUrl: './addperson.html',
//   styleUrl: './addperson.css',
// })
// export class Addperson {
//   // Direct injection using the inject() function
//   protected pService = inject(PersonService);
// public personToAdd:{id:number,fname:string,lname:string,age:number}={id:0,fname:"",lname:"",age:0};

// addPerson(){
//   this.pService.addPerson(this.personToAdd);
//   this.personToAdd={id:0,fname:"",lname:"",age:0};
// }
// }