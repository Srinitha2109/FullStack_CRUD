import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NamesService {
  [x: string]: any;
  private names:string[] = ['Srinitha','Harini','Vyomika'];
  getNames(){
    return this.names;
  }

  addName(name:string){
    this.names.push(name);
  }

  removeName(index:number){
    // this.names = this.names.filter(n=>n!==name);
    this.names.splice(index,1);
  }

}
