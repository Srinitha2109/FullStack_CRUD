import { Time } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Flight {
  flightId: number;
  source: string;
  destination: string;
  departureTime: Time;
  departureDate: Date;
}

export interface CreateFlight {
  source: string;
  destination: string;
  departureTime: Time;
  departureDate: Date;
}

// export interface FilterFlight {
//   source: string;
//   destination: string;
// }

@Injectable({
  providedIn: 'root',
})
export class FlightService {

  // private flights=[
  //   {id:1,source:'Bangalore',destination:'Delhi',deptDate:'2023-06-01',depTime:'10:00'},
  //   {id:2,source :'Mumbai',destination:'Chennai',deptDate:'2023-06-02',depTime:'14:00'},
  //   {id:3,source:'Kolkata',destination:'Hyderabad',deptDate :'2023-06-03',depTime:'16:00'}
  // ];
  private httpClient:HttpClient =inject(HttpClient);

  getAllFlights():Observable<Flight[]>{
    return this.httpClient.get<Flight[]>('http://localhost:8080/flights/findAll');
  }

  addFlight(flight: CreateFlight): Observable<CreateFlight> {
    return this.httpClient.post<CreateFlight>('http://localhost:8080/flights',flight);
  }

  removeFlightById(id: number): Observable<void> {
    return this.httpClient.delete<void>(`http://localhost:8080/flights/${id}`);
  }

  searchFlights(source:string, destination:string):Observable<Flight[]>{
    return this.httpClient.get<Flight[]>(`http://localhost:8080/flights/findBySourceDestDept/${source}/${destination}`);
  }

  getFlightById(id:number):Observable<Flight>{
    return this.httpClient.get<Flight>(`http://localhost:8080/flights/${id}`);
  }

  updateFlight(id:number,flight:Flight):Observable<Flight>{
    return this.httpClient.put<Flight>(`http://localhost:8080/flights/${id}`,flight);
  }

  // getFlightBySourceDestinationDeparture(source:string, destination:string, departureDate:Date):Observable<Flight[]>{
  //   return this.httpClient.get<Flight[]>(`http://localhost:8080/flights/findBySourceDestDept/${source}/destination/${destination}/departureDate/${departureDate}`);
  // }
  
  //  getFlightsByFilter(source: string,destination: string): Observable<Flight[]> {
  //   return this.httpClient.get<Flight[]>(
  //     `http://localhost:8080/flights/findBySourceDest/${source}/${destination}`
  //   );
  // }
  
}

  // getFlights(){
  //   return this.flights;
  // }

  // addFlight(id:number,source:string,destination:string,deptDate:string,depTime:string){
  //   this.flights.push({id,source,destination,deptDate,depTime});
  // }

  // removeFlightById(id:number){
  //   const index = this.flights.findIndex(flight => flight.id === id);
  //   this.flights.splice(index,1);
  // }

  // getFlightById(id:number){
  //   return this.flights.find(flight => flight.id === id);
  // }

  // editFlight(id:number,source:string,destination:string,deptDate:string,depTime:string){
  //   const index = this.flights.findIndex(flight => flight.id === id);
  //   this.flights[index]={id,source,destination,deptDate,depTime};
    
  // }

  // updateFlight(id:number,flightDetails:{id:number,source:string,destination:string,deptDate:string,depTime:string}){
  //   const index = this.flights.findIndex(flight => flight.id === id);
  //   if(index !== -1){
  //     this.flights[index]=flightDetails;
  //   }
  //   else{
  //     throw new Error(`Flight with id ${id} not found`);
  //   } 
  // }


