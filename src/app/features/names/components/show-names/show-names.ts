import { Component, inject } from '@angular/core';
import { NamesService } from '../../services/names-service';

@Component({
  selector: 'app-show-names',
  imports: [],
  templateUrl: './show-names.html',
  styleUrl: './show-names.css',
})
export class ShowNames {
private namesService:NamesService=inject(NamesService);
showNames(){
  return this.namesService.getNames();
}

removeName(index:number){
  this.namesService.removeName(index);
}

}
