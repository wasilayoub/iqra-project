import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Users,
  HeartHandshake,
  ArrowLeft,
  CheckCircle2,
  Share2,
  Layers,
  Sparkles
} from 'lucide-react';
import { getProjectBySlug } from '../services/api';
import { Project, GalleryItem } from '../types';
import { Lightbox } from '../components/Lightbox';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    const fetchProject = async () => {
      if (!slug) return;
      try {
        const data = await getProjectBySlug(slug);
        setProject(data);
      } catch (err) {
        console.error('Failed to load project details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-32 text-center text-slate-500">
        <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p>Loading project details...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Project Not Found</h2>
        <p className="text-sm text-slate-600">The requested project could not be found.</p>
        <Link to="/projects" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-700 text-white font-bold text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>
      </div>
    );
  }

  const galleryList: string[] = (() => {
    if (!project.gallery_urls) return [];
    if (Array.isArray(project.gallery_urls)) return project.gallery_urls;
    try {
      return JSON.parse(project.gallery_urls);
    } catch {
      return [];
    }
  })();

  const lightboxItems: GalleryItem[] = galleryList.map((url) => ({
    media_url: url,
    media_type: 'photo',
    caption: project.title
  }));

  return (
    <div className="space-y-16 pb-20">
      {/* Header Banner */}
      <section className="bg-slate-950 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs text-teal-400 hover:text-teal-300 font-bold mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Projects
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
              Status: {project.status}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {project.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-teal-400" />
              {project.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-teal-400" />
              {project.date}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content & Gallery */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Main Cover Image */}
        <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Impact Highlights Bar */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm grid grid-cols-2 sm:grid-cols-3 gap-6 text-center divide-x divide-slate-100">
          <div>
            <span className="text-3xl sm:text-4xl font-extrabold text-teal-700 block">
              {project.beneficiaries_count.toLocaleString()}+
            </span>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1 block">
              Direct Beneficiaries
            </span>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl font-extrabold text-amber-600 block">
              {project.volunteers_count}+
            </span>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1 block">
              Youth Volunteers
            </span>
          </div>
          <div className="col-span-2 sm:col-span-1 border-t sm:border-t-0 pt-4 sm:pt-0">
            <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 block">
              100%
            </span>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1 block">
              Community Delivered
            </span>
          </div>
        </div>

        {/* Project Description & Objective */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">About This Project</h2>
              <p className="text-base text-slate-700 leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-teal-50/70 border border-teal-100 space-y-2">
              <h3 className="text-sm font-bold text-teal-950 uppercase tracking-wider">Project Objective</h3>
              <p className="text-sm text-teal-900 leading-relaxed">
                {project.objective}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-2">
              <h3 className="text-sm font-bold text-emerald-950 uppercase tracking-wider">Results & Long-Term Impact</h3>
              <p className="text-sm text-emerald-900 leading-relaxed">
                {project.results_impact}
              </p>
            </div>
          </div>

          {/* Sidebar CTA Card */}
          <div className="space-y-6">
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-white">Support This Initiative</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Your time or donation allows us to scale this program to more boroughs and schools.
              </p>
              <div className="space-y-2 pt-2">
                <Link
                  to="/volunteer"
                  className="w-full text-center block py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition"
                >
                  Volunteer for this Project
                </Link>
                <Link
                  to="/donate"
                  className="w-full text-center block py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition"
                >
                  Donate to this Cause
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Project Photo Gallery */}
        {galleryList.length > 0 && (
          <div className="space-y-6 pt-6 border-t border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900">Project Photo Gallery</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {galleryList.map((url, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setLightboxIndex(idx);
                    setLightboxOpen(true);
                  }}
                  className="aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition group"
                >
                  <img
                    src={url}
                    alt={`${project.title} photo ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Lightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : lightboxItems.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < lightboxItems.length - 1 ? prev + 1 : 0))}
      />
    </div>
  );
};
