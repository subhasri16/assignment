import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from 'src/app/core/models/movie.model';
import {RouterModule} from '@angular/router'

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule,RouterModule ],
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss']
})
export class MovieCardComponent {
    @Input() movie!: Movie;

}
