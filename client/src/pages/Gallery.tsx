import React, { useEffect, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Lightbox } from '../components/Lightbox';
import { getGalleryAlbums } from '../services/api';
import { GalleryAlbum, GalleryItem } from '../types';
import { Sparkles, Image, MapPin, Calendar, Layers, Eye } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [activeItems, setActiveItems] = useState<GalleryItem[]>([]);

  const categories = [
    'All',
    'Events',
    'Projects',
    'Community Service',
    'Youth Activities',
    'Environmental Activities',
    'Workshops'
  ];

  const fetchAlbumsData = async () => {
    setLoading(true);
    try {
      const data = await getGalleryAlbums({
        category: category !== 'All' ? category : undefined
      });
      setAlbums(data);
    } catch (err) {
      console.error('Failed to load gallery albums:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlbumsData();
  }, [category]);

  const openAlbumInLightbox = (album: GalleryAlbum, initialIdx = 0) => {
    if (album.items && album.items.length > 0) {
      setActiveItems(album.items);
      setLightboxIndex(initialIdx);
      setLightboxOpen(true);
    }
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="bg-slate-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Visual Archive</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Photo & Video Gallery
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Explore curated albums of our community workshops, ecological drives, youth hackathons, and relief distributions.
          </p>
        </div>
      </section>

      {/* Main Albums Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition shadow-sm ${
                category === cat
                  ? 'bg-teal-700 text-white shadow-md shadow-teal-700/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-20 text-center text-slate-500">
            <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm">Loading albums...</p>
          </div>
        ) : albums.length === 0 ? (
          <div className="py-20 text-center text-slate-500 bg-white rounded-3xl border border-slate-200 p-12">
            <Image className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No albums in this category</h3>
            <button
              onClick={() => setCategory('All')}
              className="mt-4 px-5 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold"
            >
              Show All Albums
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {albums.map((album) => (
              <div
                key={album.id}
                onClick={() => openAlbumInLightbox(album, 0)}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col transform hover:-translate-y-1"
              >
                {/* Album Cover */}
                <div className="relative aspect-[16/11] overflow-hidden bg-slate-100">
                  <img
                    src={album.cover_image}
                    alt={album.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 rounded-full bg-white/90 text-slate-900 font-bold text-xs flex items-center gap-1.5 backdrop-blur-md shadow-lg">
                      <Eye className="w-3.5 h-3.5 text-teal-700" /> View Album ({album.items?.length || 0} Photos)
                    </span>
                  </div>

                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-teal-800 shadow-sm backdrop-blur-md">
                      {album.category}
                    </span>
                  </div>
                </div>

                {/* Album Info */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                      <Calendar className="w-3.5 h-3.5 text-teal-600" />
                      <span>{album.date}</span>
                      <span className="mx-1">•</span>
                      <MapPin className="w-3.5 h-3.5 text-teal-600" />
                      <span>{album.location}</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition">
                      {album.title}
                    </h3>

                    <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {album.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                    <span>{album.items?.length || 0} items in album</span>
                    <span className="text-teal-700 group-hover:underline">Open Lightbox →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      <Lightbox
        items={activeItems}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : activeItems.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < activeItems.length - 1 ? prev + 1 : 0))}
      />
    </div>
  );
};
