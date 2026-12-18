// trending.directive.ts
import { Directive, ElementRef, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[movieTrending]',
  standalone: true,
})
export class Trending implements OnChanges {
  @Input('movieTrending') movieRating = 0;

  constructor(private el: ElementRef) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['movieRating']) {
      const border = this.movieRating >= 8.5 ? '3px solid green' : '1px solid yellow';
      this.el.nativeElement.style.border = border;
    }
  }
}