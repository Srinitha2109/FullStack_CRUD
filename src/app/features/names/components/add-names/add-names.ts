import { Component,inject } from '@angular/core';
import { NamesService } from '../../services/names-service';

@Component({
  selector: 'app-add-names',
  imports: [],
  templateUrl: './add-names.html',
  styleUrl: './add-names.css',
})
export class AddNames {
private nameService:NamesService=inject(NamesService);
addName(name:string){
  this.nameService.addName(name);
}
}
