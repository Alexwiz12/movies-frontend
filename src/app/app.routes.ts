import { Routes } from '@angular/router';

import { MoviesComponent } from './movies/movies.component';
import { MovieComponent } from './movie/movie.component';

import { AddMovie } from './components/add-movie/add-movie';
import { EditMovie } from './components/edit-movie/edit-movie';

export const routes: Routes = [

  { path: '', redirectTo: 'movies', pathMatch: 'full' },

  { path: 'movies', component: MoviesComponent },

  { path: 'movie/:id', component: MovieComponent },

  { path: 'add', component: AddMovie },

  { path: 'edit/:id', component: EditMovie }

];