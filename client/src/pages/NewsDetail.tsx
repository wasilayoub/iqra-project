import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  User,
  Eye,
  Share2,
  Bookmark,
  Sparkles
} from 'lucide-react';
import { getNewsBySlug } from '../services/api';
import { NewsPost } from '../types';

export const NewsDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<NewsPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      if (!slug) return;
      try {
        const data = await getNewsBySlug(slug);
        setPost(data);
      } catch (err) {
        console.error('Failed to load article:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [slug]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (loading) {
    return (
      <div className="py-32 text-center text-slate-500">
        <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p>Loading article...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Article Not Found</h2>
        <p className="text-sm text-slate-600">The requested article could not be found.</p>
        <Link to="/news" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-700 text-white font-bold text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to News
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-20">
      {/* Header Banner */}
      <section className="bg-slate-950 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-xs text-teal-400 hover:text-teal-300 font-bold mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All News
          </Link>

          <div className="flex items-center gap-2 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider">
              {post.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 border-t border-slate-800 pt-6">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-teal-400" />
                {post.author}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-teal-400" />
                {post.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-teal-400" />
                {post.views} views
              </span>
            </div>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
            >
              <Share2 className="w-3.5 h-3.5 text-teal-400" />
              <span>{copied ? 'Link Copied!' : 'Share Article'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Article Body */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Featured Image */}
        <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Summary Lead */}
        <div className="p-6 sm:p-8 rounded-2xl bg-teal-50 border-l-4 border-teal-600 text-base sm:text-lg text-teal-950 font-medium leading-relaxed">
          {post.summary}
        </div>

        {/* Content Body */}
        <div className="prose prose-slate max-w-none text-slate-800 text-base sm:text-lg leading-relaxed whitespace-pre-line">
          {post.content}
        </div>

        {/* Video Embed if present */}
        {post.video_url && (
          <div className="pt-6">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Related Video</h3>
            <div className="aspect-video rounded-2xl overflow-hidden shadow-xl bg-black">
              <iframe
                src={post.video_url}
                title={post.title}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* Article Footer & Call to Action */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            Published by <strong>ZARIYA Editorial Desk</strong>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="px-5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition flex items-center gap-1.5"
            >
              <Share2 className="w-4 h-4 text-teal-700" />
              <span>{copied ? 'Link Copied!' : 'Share Story'}</span>
            </button>
            <Link
              to="/volunteer"
              className="px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition"
            >
              Join Our Next Initiative
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
};
