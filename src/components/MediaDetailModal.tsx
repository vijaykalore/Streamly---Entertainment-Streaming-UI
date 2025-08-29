import React from 'react';
import type { MediaItem } from '../types';

interface MediaDetailModalProps {
  media: MediaItem;
  onClose: () => void;
}

const MediaDetailModal: React.FC<MediaDetailModalProps> = ({ media, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg max-w-4xl w-full overflow-hidden relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300"
        >
          ✕
        </button>
        <div className="relative h-96">
          <img
            src={media.imageUrl}
            alt={media.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-2">{media.title}</h2>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-gray-400">{media.year}</span>
            <span className="text-yellow-400">★ {media.rating}</span>
            <div className="flex gap-2">
              {media.genre.map((g) => (
                <span key={g} className="px-2 py-1 bg-gray-700 rounded-full text-sm text-gray-300">
                  {g}
                </span>
              ))}
            </div>
          </div>
          <p className="text-gray-300">{media.description}</p>
        </div>
      </div>
    </div>
  );
};

export default MediaDetailModal;
