import type { MediaItem } from './types';

const mockData: MediaItem[] = [
  {
    id: '1',
    title: 'Cosmic Adventure',
    imageUrl: 'https://picsum.photos/400/600',
    description: 'An epic journey through space and time.',
    genre: ['Sci-Fi', 'Adventure'],
    year: 2024,
    rating: 4.5,
    videoUrl: 'https://example.com/video1'
  },
  {
    id: '2',
    title: 'Digital Dreams',
    imageUrl: 'https://picsum.photos/400/601',
    description: 'A virtual reality thriller that will keep you on the edge.',
    genre: ['Thriller', 'Sci-Fi'],
    year: 2024,
    rating: 4.7,
    videoUrl: 'https://example.com/video2'
  },
  {
    id: '3',
    title: 'Future City',
    imageUrl: 'https://picsum.photos/400/602',
    description: 'Life in a futuristic metropolis takes an unexpected turn.',
    genre: ['Drama', 'Sci-Fi'],
    year: 2023,
    rating: 4.2,
    videoUrl: 'https://example.com/video3'
  },
  // Add more mock data as needed
];

export default mockData;
