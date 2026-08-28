import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import { getNews } from '../services/api';
import { NewsPost } from '../types';
import { Search, Sparkles, Calendar, Eye, User, ChevronRight, Newspaper } from 'lucide-react';

export const News: React.FC = () => {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const categories = [
    'All',
    'News',
    'Announcements',
    'Achievements',
    'Stories',
    'Events',
    'Community Updates'
  ];

  const fetchNewsData = async () => {
    setLoading(true);
    try {
      const data = await getNews({
        category: category !== 'All' ? category : undefined,
        search: search ? search : undefined,
        published: 1
      });
      setPosts(data);
    } catch (err) {
      console.error('Failed to load news posts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNewsData();
  }, [category]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchNewsData();
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="bg-slate-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Stories & Updates</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            News, Stories & Announcements
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Stay informed with our latest foundation achievements, program launches, student spotlights, and press releases.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search & Category Filter Toolbar */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-12 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative max-w-lg">
            <input
              type="text"
              placeholder="Search news, stories, or announcements..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-24 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
            />
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold"
            >
              Search
            </button>
          </form>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        {loading ? (
          <div className="py-20 text-center text-slate-500">
            <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm">Loading articles...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="py-20 text-center text-slate-500 bg-white rounded-3xl border border-slate-200 p-12">
            <Newspaper className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No articles found in this category</h3>
            <button
              onClick={() => {
                setCategory('All');
                setSearch('');
              }}
              className="mt-4 px-5 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold"
            >
              Show All News
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col group transform hover:-translate-y-1"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-teal-300 backdrop-blur-md">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-teal-600" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        {post.author}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition line-clamp-2 leading-tight">
                      {post.title}
                    </h3>

                    <p className="mt-3 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                      {post.views} views
                    </span>

                    <Link
                      to={`/news/${post.slug || post.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 group-hover:text-teal-800"
                    >
                      <span>Read Story</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
