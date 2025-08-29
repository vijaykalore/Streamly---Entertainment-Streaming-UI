import React from 'react';
import type { MediaItem } from '../types';

interface MediaCardProps {
  media: MediaItem;
  onClick: () => void;
}

const MediaCard: React.FC<MediaCardProps> = ({ media, onClick }) => {
  return (
    <div
      className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-200"
      onClick={onClick}
    >
      <img
        src={media.imageUrl}
        alt={media.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-1">{media.title}</h3>
        <div className="flex justify-between items-center">
          <span className="text-gray-400">{media.year}</span>
          <span className="text-yellow-400">★ {media.rating}</span>
        </div>
      </div>
    </div>
  );
};

export default MediaCard;
