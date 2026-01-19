import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home/home.component';
import { SearchComponent } from './pages/search/search.component';
import { MovieDetailsComponent } from './pages/movie-details/movie-details.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'search', component: SearchComponent },
  { path: 'movie/:imdbId', component: MovieDetailsComponent },
  { path: 'favorites', component: FavoritesComponent },
];
