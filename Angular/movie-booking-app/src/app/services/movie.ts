import { Injectable } from '@angular/core';

export interface Movie {
  id: number;
  name: string;
  poster: string;
  language: string;
  genre: string;
  description: string;
  releaseDate: Date;
  duration: number; // in minutes
  ticketPrice: number;
  discount: number; // decimal for percent pipe (e.g., 0.15 = 15%)
  rating: number;
  totalSeats: number;
  availableSeats: number;
  status: 'Now Showing' | 'Coming Soon' | 'Housefull';
  showTimings: string[];
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private movies: Movie[] = [
    {
      id: 1,
      name: 'Interstellar',
      poster: 'https://picsum.photos/seed/interstellar/400/250',
      language: 'English',
      genre: 'sci-fi adventure',
      description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity survival on a dying Earth facing severe environmental collapse.',
      releaseDate: new Date(2026, 11, 1),
      duration: 169,
      ticketPrice: 350,
      discount: 0.15,
      rating: 8.7,
      totalSeats: 50,
      availableSeats: 18,
      status: 'Now Showing',
      showTimings: ['10:30 AM', '02:15 PM', '06:30 PM', '09:45 PM']
    },
    {
      id: 2,
      name: 'RRR',
      poster: 'https://picsum.photos/seed/rrr/400/250',
      language: 'Telugu',
      genre: 'action drama',
      description: 'A fearless revolutionary and an officer in the British force, who once shared a deep bond, decide to join forces and chart out an inspirational path of freedom.',
      releaseDate: new Date(2026, 10, 25),
      duration: 182,
      ticketPrice: 280,
      discount: 0.10,
      rating: 8.6,
      totalSeats: 60,
      availableSeats: 5,
      status: 'Now Showing',
      showTimings: ['11:00 AM', '03:00 PM', '07:00 PM']
    },
    {
      id: 3,
      name: 'Vikram',
      poster: 'https://picsum.photos/seed/vikram/400/250',
      language: 'Tamil',
      genre: 'action thriller',
      description: 'A special investigator discovers a case of serial killings is not what it seems to be, leading him down a path of extreme danger and conspiracy.',
      releaseDate: new Date(2026, 11, 10),
      duration: 175,
      ticketPrice: 250,
      discount: 0,
      rating: 8.3,
      totalSeats: 50,
      availableSeats: 0,
      status: 'Housefull',
      showTimings: ['01:00 PM', '05:00 PM', '09:00 PM']
    },
    {
      id: 4,
      name: '3 Idiots',
      poster: 'https://picsum.photos/seed/idiots/400/250',
      language: 'Hindi',
      genre: 'comedy drama',
      description: 'Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend who inspired them to think differently.',
      releaseDate: new Date(2026, 11, 5),
      duration: 170,
      ticketPrice: 220,
      discount: 0.20,
      rating: 8.4,
      totalSeats: 40,
      availableSeats: 25,
      status: 'Now Showing',
      showTimings: ['12:00 PM', '04:00 PM', '08:00 PM']
    },
    {
      id: 5,
      name: 'Galaxy Odyssey',
      poster: 'https://picsum.photos/seed/galaxy/400/250',
      language: 'English',
      genre: 'science fiction',
      description: 'Set in the year 2140, a lone pilot must navigate uncharted sectors of the Milky Way to deliver a message that could unite rival human colonies.',
      releaseDate: new Date(2027, 0, 15),
      duration: 142,
      ticketPrice: 400,
      discount: 0,
      rating: 7.4,
      totalSeats: 50,
      availableSeats: 50,
      status: 'Coming Soon',
      showTimings: ['TBA']
    },
    {
      id: 6,
      name: 'Monsoon Echoes',
      poster: 'https://picsum.photos/seed/monsoon/400/250',
      language: 'Malayalam',
      genre: 'mystery thriller',
      description: 'A journalist returns to her coastal hometown during the heavy monsoon season to investigate a decades-old disappearance that the locals refuse to talk about.',
      releaseDate: new Date(2026, 11, 12),
      duration: 138,
      ticketPrice: 200,
      discount: 0.05,
      rating: 7.8,
      totalSeats: 45,
      availableSeats: 12,
      status: 'Now Showing',
      showTimings: ['10:00 AM', '01:30 PM', '06:00 PM']
    },
    {
      id: 7,
      name: 'Midnight Drift',
      poster: 'https://picsum.photos/seed/drift/400/250',
      language: 'Hindi',
      genre: 'action crime',
      description: 'An undercover street racer enters an international underground tournament to infiltrate a smuggling syndicate operating across major metropolitan cities.',
      releaseDate: new Date(2026, 11, 14),
      duration: 128,
      ticketPrice: 240,
      discount: 0,
      rating: 4.6,
      totalSeats: 50,
      availableSeats: 38,
      status: 'Now Showing',
      showTimings: ['11:30 AM', '04:30 PM', '09:15 PM']
    },
    {
      id: 8,
      name: 'Shadow Kingdom',
      poster: 'https://picsum.photos/seed/shadow/400/250',
      language: 'Telugu',
      genre: 'historical fantasy',
      description: 'When an ancient fortress awakens after centuries of silence, a young warrior must gather the scattered clans to protect the valley from an encroaching darkness.',
      releaseDate: new Date(2027, 1, 5),
      duration: 165,
      ticketPrice: 320,
      discount: 0.10,
      rating: 8.9,
      totalSeats: 60,
      availableSeats: 60,
      status: 'Coming Soon',
      showTimings: ['TBA']
    }
  ];

  getMovies(): Movie[] {
    return this.movies;
  }

  getLanguages(): string[] {
    return [...new Set(this.movies.map(m => m.language))];
  }
}