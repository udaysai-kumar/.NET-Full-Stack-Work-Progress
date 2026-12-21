import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Episode } from '../../models/show';
import { ShowService } from '../../services/show';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RuntimeFormatPipe, ShortDescriptionPipe],
  templateUrl: './episodes.html'
})
export class Episodes implements OnInit {
  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  showId = 0;
  episodes: Episode[] = [];
  filteredEpisodes: Episode[] = [];
  seasons: number[] = [];
  selectedSeason = '';
  loading = false;
  error = '';

  ngOnInit(): void {
    this.showId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.showId) {
      this.loading = true;
      this.showService.getEpisodesByShowId(this.showId).subscribe({
        next: (data) => {
          this.episodes = data;
          this.seasons = [...new Set(data.map(ep => ep.season))].sort((a, b) => a - b);
          this.applySeasonFilter();
          this.loading = false;
        },
        error: () => {
          this.error = 'Failed to load episodes.';
          this.loading = false;
        }
      });
    }
  }

  applySeasonFilter(): void {
    this.filteredEpisodes = !this.selectedSeason
      ? this.episodes
      : this.episodes.filter(ep => ep.season === Number(this.selectedSeason));
  }
}