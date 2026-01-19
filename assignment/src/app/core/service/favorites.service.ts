import { Injectable, signal } from '@angular/core';
import { Movie } from '../models/movie.model';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
 favorites = signal<any[]>(
    JSON.parse(localStorage.getItem('favorites') || '[]')
  );

  isFavorite(id: string): boolean {
    return this.favorites().some(m => m.imdbID === id);
  }

  add(movie: any) {
    if (!this.isFavorite(movie.imdbID)) {
      const basicMovie = {
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster
      };
      this.favorites.update(f => [...f, basicMovie]);
      localStorage.setItem('favorites', JSON.stringify(this.favorites()));
    }
  }

  remove(id: string) {
    this.favorites.update(f => f.filter(m => m.imdbID !== id));
    localStorage.setItem('favorites', JSON.stringify(this.favorites()));
  }
}
