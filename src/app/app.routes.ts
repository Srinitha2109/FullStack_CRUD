import { Routes } from '@angular/router';
import { EditPeople } from './features/arrayOfObjects/components/edit-people/edit-people';
import { ShowPeople } from './features/arrayOfObjects/components/show-people/show-people';
import { AddPeople } from './features/arrayOfObjects/components/add-people/add-people';
import { ShowFlights } from './features/flight/components/show-flights/show-flights';
import { AddFlight } from './features/flight/components/add-flight/add-flight';
import { UpdateFlight } from './features/flight/components/update-flight/update-flight';
import { SearchFlights } from './features/flight/components/search-flights/search-flights';

export const routes: Routes = [
    {path:'', redirectTo:'show-flights', pathMatch:'full'},
    {path:'show-flights',component:ShowFlights},
    {path:'add-flight',component:AddFlight},
    {path:'update-flight/:id',component:UpdateFlight},
    {path:'search-flights',component:SearchFlights}
];
