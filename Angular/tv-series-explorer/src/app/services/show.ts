import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Show, SearchResult, Episode } from '../models/show';

@Injectable({
  providedIn: 'root'
})
export class ShowService {
  private http = inject(HttpClient);
  private baseUrl = 'https://api.tvmaze.com';

  private showsCache: Show[] | null = null;
  private showDetailCache = new Map<number, Show>();
  private episodesCache = new Map<number, Episode[]>();

  getAllShows(): Observable<Show[]> {
    if (this.showsCache) {
      return of(this.showsCache);
    }
    return this.http.get<Show[]>(`${this.baseUrl}/shows?page=0`).pipe(
      tap(data => (this.showsCache = data))
    );
  }

  getShowById(id: number): Observable<Show> {
    if (this.showDetailCache.has(id)) {
      return of(this.showDetailCache.get(id)!);
    }
    return this.http.get<Show>(`${this.baseUrl}/shows/${id}`).pipe(
      tap(data => this.showDetailCache.set(id, data))
    );
  }

  searchShows(name: string): Observable<SearchResult[]> {
    return this.http.get<SearchResult[]>(
      `${this.baseUrl}/search/shows?q=${encodeURIComponent(name)}`
    );
  }

  getEpisodesByShowId(id: number): Observable<Episode[]> {
    if (this.episodesCache.has(id)) {
      return of(this.episodesCache.get(id)!);
    }
    return this.http.get<Episode[]>(`${this.baseUrl}/shows/${id}/episodes`).pipe(
      tap(data => this.episodesCache.set(id, data))
    );
  }
}