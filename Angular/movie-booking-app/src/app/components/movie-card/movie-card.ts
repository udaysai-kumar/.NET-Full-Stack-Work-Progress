import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../services/movie';
import { MovieHighlightDirective } from '../../directives/movie-highlight';
import { TrendingMovieDirective } from '../../directives/trending-movie';
import { DurationPipe } from '../../pipes/duration-pipe';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule, MovieHighlightDirective, TrendingMovieDirective, DurationPipe],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCardComponent {
  @Input({ required: true }) movie!: Movie;
  @Output() book = new EventEmitter<Movie>();
  @Output() select = new EventEmitter<Movie>();

  get seatPercent(): number {
    return (this.movie.availableSeats / this.movie.totalSeats) * 100;
  }

  getRatingColor(rating: number): string {
    if (rating >= 8) return 'green';
    if (rating >= 5) return 'orange';
    return 'red';
  }

  onBook(): void {
    this.book.emit(this.movie);
  }

  onSelect(): void {
    this.select.emit(this.movie);
  }
}