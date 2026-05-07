import { Routes } from '@angular/router';
import { MoviesComponent } from './movies/movies.component';
import { MovieComponent } from './movie/movie.component';

export const routes: Routes = [
  { path: '', redirectTo: 'movies', pathMatch: 'full' }, // 👈 ESTA LÍNEA
  { path: 'movies', component: MoviesComponent },
  { path: 'movie', component: MovieComponent },
];