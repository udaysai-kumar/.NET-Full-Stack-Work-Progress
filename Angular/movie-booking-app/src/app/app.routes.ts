import { Routes } from '@angular/router';
import { MoviesComponent } from './components/movies/movies';

export const routes: Routes = [
  { path: '', component: MoviesComponent },
  { path: 'movies', component: MoviesComponent },
  { path: '**', redirectTo: '' }
];