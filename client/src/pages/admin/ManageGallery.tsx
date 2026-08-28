import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Upload, Image, CheckCircle2 } from 'lucide-react';
import { getGalleryAlbums, createGalleryAlbum, updateGalleryAlbum, deleteGalleryAlbum, uploadFile } from '../../services/api';
import { GalleryAlbum, GalleryItem } from '../../types';

export const ManageGallery: React.FC = () => {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [editingAlbum, setEditingAlbum] = useState<Partial<GalleryAlbum> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Item management inside album
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [newItemUrl, setNewItemUrl] = useState('');
  const [newItemCaption, setNewItemCaption] = useState('');

  const fetchAlbumsList = async () => {
    try {
      const data = await getGalleryAlbums();
      setAlbums(data);
    } catch (err) {
      console.error('Failed to load gallery albums:', err);
    }
  };

  useEffect(() => {
    fetchAlbumsList();
  }, []);

  const handleFileUploadCover = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      try {
        const url = await uploadFile(e.target.files[0]);
        setEditingAlbum((prev) => ({ ...prev, cover_image: url }));
      } catch (err) {
        console.error('Photo upload failed:', err);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleFileUploadItem = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      try {
        const url = await uploadFile(e.target.files[0]);
        setNewItemUrl(url);
      } catch (err) {
        console.error('Photo upload failed:', err);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleAddItem = () => {
    if (!newItemUrl) return;
    setItems((prev) => [
      ...prev,
      {
        media_url: newItemUrl,
        media_type: 'photo',
        caption: newItemCaption
      }
    ]);
    setNewItemUrl('');
    setNewItemCaption('');
  };

  const handleRemoveItem = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAlbum?.title) return;

    setLoading(true);
    try {
      const payload = {
        ...editingAlbum,
        items
      };

      if (isNew) {
        await createGalleryAlbum(payload);
        setFeedback('Gallery album created successfully!');
      } else {
        await updateGalleryAlbum(editingAlbum.id!, payload);
        setFeedback('Gallery album updated successfully!');
      }
      setEditingAlbum(null);
      setIsNew(false);
      fetchAlbumsList();
      setTimeout(() => setFeedback(''), 3000);
    } catch (err) {
      console.error('Failed to save album:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this album and its photos?')) {
      try {
        await deleteGalleryAlbum(id);
        fetchAlbumsList();
      } catch (err) {
        console.error('Failed to delete album:', err);
      }
    }
  };

  const categories = [
    'Events',
    'Projects',
    'Community Service',
    'Youth Activities',
    'Environmental Activities',
    'Workshops',
    'Other'
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Manage Gallery Albums</h1>
          <p className="text-xs text-slate-400 mt-1">
            Create photo albums, upload event photographs, and organize community archives.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingAlbum({
              title: '',
              category: 'Community Service',
              date: '2026-06-20',
              location: 'London, UK',
              description: '',
              cover_image: ''
            });
            setItems([]);
            setIsNew(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" /> Create Album
        </button>
      </div>

      {feedback && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> {feedback}
        </div>
      )}

      {/* Editor Modal/Form */}
      {editingAlbum && (
        <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-white">
              {isNew ? 'Create New Album' : `Edit: ${editingAlbum.title}`}
            </h3>
            <button
              onClick={() => {
                setEditingAlbum(null);
                setIsNew(false);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-300 mb-1">Album Title *</label>
                <input
                  type="text"
                  required
                  value={editingAlbum.title || ''}
                  onChange={(e) => setEditingAlbum({ ...editingAlbum, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Category</label>
                <select
                  value={editingAlbum.category || 'Community Service'}
                  onChange={(e) => setEditingAlbum({ ...editingAlbum, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Date</label>
                <input
                  type="text"
                  value={editingAlbum.date || ''}
                  onChange={(e) => setEditingAlbum({ ...editingAlbum, date: e.target.value })}
                  placeholder="2026-06-20"
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Location</label>
                <input
                  type="text"
                  value={editingAlbum.location || ''}
                  onChange={(e) => setEditingAlbum({ ...editingAlbum, location: e.target.value })}
                  placeholder="London, UK"
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>
            </div>

            {/* Cover Image */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Album Cover Image URL / Upload</label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={editingAlbum.cover_image || ''}
                  onChange={(e) => setEditingAlbum({ ...editingAlbum, cover_image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
                <label className="cursor-pointer px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 shrink-0">
                  <Upload className="w-4 h-4 text-teal-400" />
                  <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                  <input type="file" accept="image/*" onChange={handleFileUploadCover} className="hidden" />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Description</label>
              <textarea
                rows={2}
                value={editingAlbum.description || ''}
                onChange={(e) => setEditingAlbum({ ...editingAlbum, description: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            {/* Photos inside album */}
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h4 className="text-sm font-bold text-teal-400 uppercase tracking-wider">
                Album Photos ({items.length})
              </h4>

              {/* Add New Photo Item */}
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">Photo URL</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newItemUrl}
                        onChange={(e) => setNewItemUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs"
                      />
                      <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 font-bold shrink-0">
                        Upload
                        <input type="file" accept="image/*" onChange={handleFileUploadItem} className="hidden" />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">Caption / Description</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newItemCaption}
                        onChange={(e) => setNewItemCaption(e.target.value)}
                        placeholder="e.g. Volunteers planting saplings"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleAddItem}
                        className="px-4 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shrink-0"
                      >
                        Add Photo
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Existing items preview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {items.map((item, idx) => (
                  <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-800 group bg-slate-900">
                    <img src={item.media_url} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(idx)}
                      className="absolute top-2 right-2 p-1 rounded-md bg-rose-600 text-white opacity-0 group-hover:opacity-100 transition"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    {item.caption && (
                      <span className="absolute bottom-0 inset-x-0 bg-slate-950/80 p-1 text-[10px] text-white truncate text-center">
                        {item.caption}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingAlbum(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Album
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Albums List */}
      <div className="space-y-4">
        {albums.map((album) => (
          <div
            key={album.id}
            className="bg-slate-950 rounded-2xl p-5 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={album.cover_image}
                alt={album.title}
                className="w-16 h-12 rounded-xl object-cover shrink-0 border border-slate-700"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] font-bold">
                    {album.category}
                  </span>
                  <span className="text-slate-400 text-xs">{album.date} • {album.location}</span>
                </div>
                <h4 className="text-sm font-bold text-white mt-0.5">{album.title}</h4>
                <p className="text-xs text-slate-400">{album.items?.length || 0} photos in album</p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={() => {
                  setEditingAlbum(album);
                  setItems(album.items || []);
                  setIsNew(false);
                }}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-teal-400"
                title="Edit Album & Photos"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(album.id!)}
                className="p-2 rounded-xl bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                title="Delete Album"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
