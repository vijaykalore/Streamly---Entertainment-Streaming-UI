import React from 'react';
import MediaCard from './MediaCard';
import type { MediaItem } from '../types';

interface MediaGridProps {
  mediaList: MediaItem[];
  onSelect: (mediaId: string) => void;
}

const MediaGrid: React.FC<MediaGridProps> = ({ mediaList, onSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 p-4">
      {mediaList.map((media) => (
        <MediaCard key={media.id} media={media} onClick={() => onSelect(media.id)} />
      ))}
    </div>
  );
};

export default MediaGrid;
