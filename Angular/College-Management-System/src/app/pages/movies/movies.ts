import { Component } from '@angular/core';
import { Trending } from '../../directives/trending/trending';

export interface Movie {
  id: number;
  name: string;
  ratings: number;
}

@Component({
  selector: 'app-movies',
  imports: [Trending],
  templateUrl: './movies.html',
  styleUrl: './movies.css',
})
export class Movies {
  moviesData: Movie[] = [
    { id: 1, name: 'RRR', ratings: 9.0 },
    { id: 2, name: 'Kalki 2898 AD', ratings: 8.2 },
    { id: 3, name: 'Salaar', ratings: 8.6 },
  ];
}