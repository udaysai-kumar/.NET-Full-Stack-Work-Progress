export interface Show {
  id: number;
  name: string;
  language: string | null;
  genres: string[];
  status: string;
  runtime: number | null;
  premiered: string | null;
  officialSite: string | null;
  rating: {
    average: number | null;
  };
  image: {
    medium: string;
    original: string;
  } | null;
  summary: string | null;
}

export interface SearchResult {
  score: number;
  show: Show;
}

export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number;
  airdate: string | null;
  runtime: number | null;
  image: {
    medium: string;
    original: string;
  } | null;
  summary: string | null;
}