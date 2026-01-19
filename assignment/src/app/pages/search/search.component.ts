import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from 'src/app/core/service/movie.service';
import { ActivatedRoute } from '@angular/router';
import { MovieCardComponent } from "../../shared/components/movie-card/movie-card/movie-card.component";

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, MovieCardComponent],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent {
  movies: any[] = [];

  constructor(route: ActivatedRoute, svc: MovieService) {
    route.queryParams.subscribe(p => {
      svc.searchMovies(p['q']).subscribe(r => this.movies = r.Search || []);
    });
  }
}
