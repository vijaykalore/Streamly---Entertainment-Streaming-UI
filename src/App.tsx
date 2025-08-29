import { useState } from 'react';
import type { MediaItem } from './types';
import mockData from './mockData';
import MediaGrid from './components/MediaGrid';
import SearchBar from './components/SearchBar';
import MediaDetailModal from './components/MediaDetailModal';
import './App.css';

export default function App() {
  const [mediaList] = useState<MediaItem[]>(mockData);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [searchResults, setSearchResults] = useState<MediaItem[]>(mockData);

  const handleSearch = (query: string) => {
    const filtered = mockData.filter((media) =>
      media.title.toLowerCase().includes(query.toLowerCase()) ||
      media.genre.some((g) => g.toLowerCase().includes(query.toLowerCase()))
    );
    setSearchResults(filtered);
  };

  const handleSelectMedia = (mediaId: string) => {
    const media = mediaList.find((m) => m.id === mediaId);
    if (media) {
      setSelectedMedia(media);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold mb-4">Streamly</h1>
          <SearchBar onSearch={handleSearch} />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <MediaGrid mediaList={searchResults} onSelect={handleSelectMedia} />
      </main>

      {selectedMedia && (
        <MediaDetailModal
          media={selectedMedia}
          onClose={() => setSelectedMedia(null)}
        />
      )}
    </div>
  );
}
