import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../../core/service/movie.service';
import { MovieCardComponent } from "../../../shared/components/movie-card/movie-card/movie-card.component";


@Component({
  standalone: true,
  template: `
    <h2>Popular</h2>
    <div class="movies">
      <app-movie-card *ngFor="let m of movies" [movie]="m"></app-movie-card>
    </div>
  `,
  styles: [`
    .movies { display: flex; flex-wrap: wrap; }
  `],
  imports: [MovieCardComponent]
})
export class HomeComponent implements OnInit {
  movies: any[] = [];

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.movieService.searchMovies('Avengers').subscribe(r => this.movies = r.Search || []);
  }
}
