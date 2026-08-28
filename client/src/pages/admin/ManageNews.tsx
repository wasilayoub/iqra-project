import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Upload, Newspaper, CheckCircle2, Eye } from 'lucide-react';
import { getNews, createNewsPost, updateNewsPost, deleteNewsPost, uploadFile } from '../../services/api';
import { NewsPost } from '../../types';

export const ManageNews: React.FC = () => {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [editingPost, setEditingPost] = useState<Partial<NewsPost> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  const fetchNewsList = async () => {
    try {
      const data = await getNews();
      setPosts(data);
    } catch (err) {
      console.error('Failed to load news posts:', err);
    }
  };

  useEffect(() => {
    fetchNewsList();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      try {
        const url = await uploadFile(e.target.files[0]);
        setEditingPost((prev) => ({ ...prev, featured_image: url }));
      } catch (err) {
        console.error('Photo upload failed:', err);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost?.title || !editingPost?.content) return;

    setLoading(true);
    try {
      if (isNew) {
        await createNewsPost(editingPost);
        setFeedback('Post published successfully!');
      } else {
        await updateNewsPost(editingPost.id!, editingPost);
        setFeedback('Post updated successfully!');
      }
      setEditingPost(null);
      setIsNew(false);
      fetchNewsList();
      setTimeout(() => setFeedback(''), 3000);
    } catch (err) {
      console.error('Failed to save post:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await deleteNewsPost(id);
        fetchNewsList();
      } catch (err) {
        console.error('Failed to delete post:', err);
      }
    }
  };

  const categories = [
    'News',
    'Announcements',
    'Achievements',
    'Stories',
    'Events',
    'Community Updates'
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Manage News & Blog Posts</h1>
          <p className="text-xs text-slate-400 mt-1">
            Write articles, press releases, student spotlights, and foundation announcements.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingPost({
              title: '',
              slug: '',
              category: 'News',
              featured_image: '',
              gallery_urls: '[]',
              date: new Date().toISOString().split('T')[0],
              author: 'Editorial Team',
              summary: '',
              content: '',
              video_url: '',
              published: 1
            });
            setIsNew(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" /> Create New Article
        </button>
      </div>

      {feedback && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> {feedback}
        </div>
      )}

      {/* Editor Modal/Form */}
      {editingPost && (
        <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-white">
              {isNew ? 'Create New Post' : `Edit: ${editingPost.title}`}
            </h3>
            <button
              onClick={() => {
                setEditingPost(null);
                setIsNew(false);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-300 mb-1">Article Title *</label>
                <input
                  type="text"
                  required
                  value={editingPost.title || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Category</label>
                <select
                  value={editingPost.category || 'News'}
                  onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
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

            {/* Featured Image */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Featured Image URL / Upload</label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={editingPost.featured_image || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, featured_image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
                <label className="cursor-pointer px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 shrink-0">
                  <Upload className="w-4 h-4 text-teal-400" />
                  <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Author Name</label>
                <input
                  type="text"
                  value={editingPost.author || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, author: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Date</label>
                <input
                  type="text"
                  value={editingPost.date || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, date: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Article Summary (Short Lead)</label>
              <textarea
                rows={2}
                value={editingPost.summary || ''}
                onChange={(e) => setEditingPost({ ...editingPost, summary: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Full Content (Supports Markdown & Formatting) *</label>
              <textarea
                rows={8}
                required
                value={editingPost.content || ''}
                onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm font-mono"
              />
            </div>

            <div className="flex items-center gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-300">
                <input
                  type="checkbox"
                  checked={!!editingPost.published}
                  onChange={(e) => setEditingPost({ ...editingPost, published: e.target.checked ? 1 : 0 })}
                  className="rounded text-teal-600 focus:ring-teal-500"
                />
                <span>Published (Visible to Public)</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Publish Article
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-slate-950 rounded-2xl p-5 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={post.featured_image}
                alt={post.title}
                className="w-16 h-12 rounded-xl object-cover shrink-0 border border-slate-700"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] font-bold">
                    {post.category}
                  </span>
                  <span className="text-slate-400 text-xs">{post.date} • By {post.author}</span>
                  <span className="text-slate-500 text-xs">({post.views} views)</span>
                </div>
                <h4 className="text-sm font-bold text-white mt-0.5">{post.title}</h4>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={() => {
                  setEditingPost(post);
                  setIsNew(false);
                }}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-teal-400"
                title="Edit Article"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(post.id!)}
                className="p-2 rounded-xl bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                title="Delete Article"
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
