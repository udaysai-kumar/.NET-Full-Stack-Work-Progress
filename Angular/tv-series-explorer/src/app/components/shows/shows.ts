import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Show } from '../../models/show';
import { ShowService } from '../../services/show';
import { ShowCard } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [CommonModule, FormsModule, ShowCard],
  templateUrl: './shows.html'
})
export class Shows implements OnInit {
  private showService = inject(ShowService);
  private cdr = inject(ChangeDetectorRef);

  allShows: Show[] = [];
  filteredShows: Show[] = [];
  loading = false;
  error = '';

  searchQuery = '';
  selectedLanguage = '';
  selectedGenre = '';
  selectedRating = '';
  selectedStatus = '';

  languages: string[] = [];
  genres: string[] = [];
  statuses: string[] = [];

  ngOnInit(): void {
    this.loadAllShows();
  }

  loadAllShows(): void {
    this.loading = true;
    this.error = '';
    this.showService.getAllShows().subscribe({
      next: (data) => {
        this.allShows = data;
        this.populateFilters(data);
        this.applyFilters();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Failed to load TV shows. Please try again later.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSearch(): void {
    const query = this.searchQuery.trim();
    if (!query) {
      this.loadAllShows();
      return;
    }

    this.loading = true;
    this.error = '';
    this.showService.searchShows(query).subscribe({
      next: (results) => {
        const shows = results.map(r => r.show);
        this.allShows = shows;
        this.populateFilters(shows);
        this.applyFilters();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Search failed. Please try again.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  populateFilters(shows: Show[]): void {
    this.languages = [...new Set(shows.map(s => s.language).filter((l): l is string => !!l))].sort();
    this.genres = [...new Set(shows.flatMap(s => s.genres))].sort();
    this.statuses = [...new Set(shows.map(s => s.status).filter(Boolean))].sort();
  }

  applyFilters(): void {
    this.filteredShows = this.allShows.filter(show => {
      const matchLang = !this.selectedLanguage || show.language === this.selectedLanguage;
      const matchGenre = !this.selectedGenre || show.genres.includes(this.selectedGenre);
      const matchStatus = !this.selectedStatus || show.status === this.selectedStatus;
      const avg = show.rating.average;
      let matchRating = true;
      if (this.selectedRating === '9') matchRating = avg !== null && avg >= 9;
      else if (this.selectedRating === '8') matchRating = avg !== null && avg >= 8;
      else if (this.selectedRating === '6') matchRating = avg !== null && avg >= 6;
      else if (this.selectedRating === 'below6') matchRating = avg !== null && avg < 6;
      return matchLang && matchGenre && matchStatus && matchRating;
    });
  }

  resetFilters(): void {
    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedRating = '';
    this.selectedStatus = '';
    this.searchQuery = '';
    this.loadAllShows();
  }
}