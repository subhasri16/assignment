import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor( private http : HttpClient) { }

  private baseUrl = 'http://stg-api.tightslap.in:3005/api/website' 

  GetBanners(): Observable<any> {
     return this.http.get(`${this.baseUrl}/banners`)
  }

  

}
