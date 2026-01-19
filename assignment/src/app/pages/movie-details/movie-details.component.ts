import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from 'src/app/core/service/movie.service';
import { FavoritesService } from 'src/app/core/service/favorites.service';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-details.component.html',
  styleUrls: ['./movie-details.component.scss']
})
export class MovieDetailsComponent {

 movie: any;

  constructor(
    private route: ActivatedRoute,
    private service: MovieService,
    public fav: FavoritesService
  ) {
    this.route.params.subscribe(p => {
      this.service.getMovieById(p['imdbId']).subscribe(r => this.movie = r);
    });
  }

  toggleFavorite() {
    if (this.fav.isFavorite(this.movie.imdbID)) {
      this.fav.remove(this.movie.imdbID);
    } else {
      this.fav.add(this.movie);
    }
  }

}
