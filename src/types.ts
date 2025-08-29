export interface MediaItem {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  genre: string[];
  year: number;
  rating: number;
  videoUrl: string;
}

export interface SearchState {
  query: string;
  results: MediaItem[];
  loading: boolean;
  error?: string;
}
