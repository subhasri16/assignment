import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private baseUrl = 'https://www.omdbapi.com/';

  constructor(private http: HttpClient) {}

  searchMovies(term: string, page = 1): Observable<any> {
    return this.http.get<any>(this.baseUrl, {
      params: { s: term, page }
    });
  }

  getMovieById(id: string): Observable<any> {
    return this.http.get<any>(this.baseUrl, {
      params: { i: id, plot: 'full' }
    });
  }
}
