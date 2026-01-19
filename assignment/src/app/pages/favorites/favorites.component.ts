import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieCardComponent } from "../../shared/components/movie-card/movie-card/movie-card.component";
import { FavoritesService } from '../../core/service/favorites.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, MovieCardComponent],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss']
})
export class FavoritesComponent {
 constructor(public fav: FavoritesService) {}
}
