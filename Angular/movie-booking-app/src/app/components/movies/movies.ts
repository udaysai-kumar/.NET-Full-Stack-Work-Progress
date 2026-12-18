import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movie, MovieService } from '../../services/movie';
import { MovieCardComponent } from '../movie-card/movie-card';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCardComponent],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class MoviesComponent implements OnInit {
  movies: Movie[] = [];
  languages: string[] = [];
  selectedLanguage = 'All';
  selectedStatus = 'All';
  selectedMovie: Movie | null = null;
  bookingMessage = '';

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movies = this.movieService.getMovies();
    this.languages = this.movieService.getLanguages();
  }

  get filteredMovies(): Movie[] {
    return this.movies.filter(m => {
      const matchLang = this.selectedLanguage === 'All' || m.language === this.selectedLanguage;
      const matchStatus = this.selectedStatus === 'All' || m.status === this.selectedStatus;
      return matchLang && matchStatus;
    });
  }

  bookTicket(movie: Movie): void {
    if (movie.availableSeats > 0) {
      movie.availableSeats--;
      this.bookingMessage = `1 ticket booked for ${movie.name}! Remaining seats: ${movie.availableSeats}`;

      if (movie.availableSeats === 0) {
        movie.status = 'Housefull';
      }
    }
  }

  showDebug(movie: Movie): void {
    this.selectedMovie = movie;
  }
}