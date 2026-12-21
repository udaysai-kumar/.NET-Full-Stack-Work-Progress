import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Show } from '../../models/show';
import { ShowService } from '../../services/show';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';


@Component({
  selector: 'app-show-details',
  standalone: true,
  imports: [CommonModule, RouterLink, RatingStatusPipe, RuntimeFormatPipe, GenreFormatPipe, ShortDescriptionPipe, ShowStatusPipe],
  templateUrl: './show-details.html'
})
export class ShowDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);
  private cdr = inject(ChangeDetectorRef);

  show: Show | null = null;
  loading = false;
  error = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loading = true;
      this.showService.getShowById(id).subscribe({
        next: (data) => {
          this.show = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Could not load show details.';
          this.loading = false;
        }
      });
    }
  }
}