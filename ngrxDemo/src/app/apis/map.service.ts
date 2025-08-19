import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MapService {

  constructor(private http:HttpClient) { }

  public url = 'http://localhost:4000/calculateRoute';

  public mapCoordinates(origin: any, destination: any){
    return this.http.post(this.url,{origin,destination})
  }
}
