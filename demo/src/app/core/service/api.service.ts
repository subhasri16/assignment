import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class ApiService {

constructor ( private http : HttpClient) {}

private baseUrl = 'https://jsonplaceholder.typicode.com'

GetUser() : Observable <any> {
  return this.http.get(`${this.baseUrl}/Users`)
}


GetById(userID : any) : Observable <any> {
  return this.http.get(`${this.baseUrl}/Users/${userID}`)
}




}
