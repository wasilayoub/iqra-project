import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GalleryItem } from '../types';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || items.length === 0) return null;

  const currentItem = items[currentIndex];

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition z-10"
        title="Close Lightbox (Esc)"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      {items.length > 1 && (
        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition z-10"
          title="Previous Image (Left Arrow)"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Next button */}
      {items.length > 1 && (
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition z-10"
          title="Next Image (Right Arrow)"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Media container */}
      <div className="max-w-5xl max-h-[85vh] flex flex-col items-center justify-center">
        {currentItem.media_type === 'video' ? (
          <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black">
            <iframe
              src={currentItem.media_url}
              title={currentItem.caption || 'Video'}
              className="w-full h-full"
              allowFullScreen
            />
          </div>
        ) : (
          <img
            src={currentItem.media_url}
            alt={currentItem.caption || 'Gallery Image'}
            className="max-h-[75vh] w-auto object-contain rounded-xl shadow-2xl transition duration-300"
          />
        )}

        {/* Caption & Counter */}
        <div className="mt-4 text-center max-w-xl">
          {currentItem.caption && (
            <p className="text-white text-base font-medium">{currentItem.caption}</p>
          )}
          <p className="text-slate-400 text-xs mt-1">
            {currentIndex + 1} of {items.length}
          </p>
        </div>
      </div>
    </div>
  );
};
