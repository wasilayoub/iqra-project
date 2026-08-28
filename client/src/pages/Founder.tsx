import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Briefcase,
  Quote,
  Sparkles,
  Lightbulb,
  Heart,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Compass,
  Phone,
  PhoneCall,
  Mail,
  ExternalLink
} from 'lucide-react';
import { InstagramIcon } from '../components/SocialIcons';
import { getFounders } from '../services/api';
import { FounderProfile } from '../types';

export const Founder: React.FC = () => {
  const [founders, setFounders] = useState<FounderProfile[]>([]);
  const [selectedFounderId, setSelectedFounderId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const profileRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const fetchFoundersList = async () => {
      try {
        const data = await getFounders();
        setFounders(data);
        if (data.length > 0) {
          setSelectedFounderId(data[0].id || null);
        }
      } catch (err) {
        console.error('Failed to load founders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFoundersList();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-teal-700 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const activeFounder = founders.find((f) => f.id === selectedFounderId) || founders[0];

  if (!activeFounder) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">No Founder Profiles Found</h2>
      </div>
    );
  }

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Header & 3-Founders Switcher */}
      <section className="bg-slate-950 text-white py-16 text-center border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>Foundational Leadership & Vision</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Meet Our Visionary Founders
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Discover the three pioneering architects of ZARIYA (The Unseen Hands) and their personal philosophies, journeys, direct contacts, Instagram profiles, and messages to the youth.
          </p>

        </div>
      </section>
      {/* 6. All 3 Founders Side-by-Side Grid Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {founders.map((f, i) => (
            <div
              key={f.id || i}
              onClick={() => {
                setSelectedFounderId(f.id!);
                setTimeout(() => {
                  profileRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 50);
              }}
              className="group bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-xl transition cursor-pointer"
            >
              <div className="space-y-4">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src={f.photo_url || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'}
                    alt={f.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80';
                    }}
                  />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-teal-700 uppercase tracking-wider">
                    Founder #{i + 1}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">{f.name}</h3>
                  <p className="text-xs font-semibold text-teal-600">{f.designation}</p>

                  {/* Phone & Instagram Links */}
                  <div className="flex flex-wrap items-center gap-3 mt-2 pt-2 border-t border-slate-100">
                    {f.phone && (
                      <a
                        href={`tel:${f.phone}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-mono text-slate-700 hover:text-teal-700 transition font-bold"
                      >
                        <Phone className="w-3.5 h-3.5 text-teal-600" />
                        <span>{f.phone}</span>
                      </a>
                    )}
                    {f.instagram_url && (
                      <a
                        href={f.instagram_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs text-pink-600 hover:text-pink-700 transition font-bold"
                      >
                        <InstagramIcon className="w-3.5 h-3.5 text-pink-500" />
                        <span>Instagram</span>
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  "{f.quote}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100">
                <div
                  className="w-full py-2.5 rounded-xl bg-slate-900 group-hover:bg-teal-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <span>View Story & Vision</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Active Founder Spotlight & Hero Details */}
      <section ref={profileRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-slate-900 text-white rounded-3xl p-8 lg:p-12 border border-slate-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Founder Large Portrait */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800 bg-slate-950">
                <img
                  src={activeFounder.photo_url || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'}
                  alt={activeFounder.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80';
                  }}
                />
              </div>
              <div className="absolute -bottom-4 left-4 right-4 bg-teal-600 text-white px-5 py-3 rounded-2xl shadow-xl text-center text-xs font-extrabold uppercase tracking-wider">
                {activeFounder.designation}
              </div>
            </div>

            {/* Founder Main Info, Phone, Instagram & Lead Quote */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Executive Profile</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                </div>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {activeFounder.name}
              </h2>

              <blockquote className="p-6 rounded-3xl bg-slate-950 border-l-4 border-teal-400 text-slate-200 text-lg sm:text-xl italic font-serif leading-relaxed relative">
                <Quote className="w-8 h-8 text-teal-400/30 absolute top-4 right-4" />
                "{activeFounder.quote}"
              </blockquote>

              <p className="text-base text-slate-300 leading-relaxed">
                {activeFounder.bio}
              </p>

              {/* Dedicated Phone & Instagram Contact Card */}
              {(activeFounder.phone || activeFounder.instagram_url) && (
                <div className="p-5 rounded-2xl bg-slate-950 border border-teal-500/30 flex flex-wrap items-center justify-between gap-4 shadow-inner">

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    {activeFounder.phone && (
                      <a
                        href={`tel:${activeFounder.phone}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white font-bold text-xs shadow-md transition transform hover:-translate-y-0.5"
                      >
                        <PhoneCall className="w-4 h-4 text-amber-300" />
                        <span>Call Office</span>
                      </a>
                    )}
                    {activeFounder.instagram_url && (
                      <a
                        href={activeFounder.instagram_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold text-xs shadow-md transition transform hover:-translate-y-0.5"
                      >
                        <InstagramIcon className="w-3.5 h-3.5" />
                        <span>Follow</span>
                        <ExternalLink className="w-3 h-3 opacity-70" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold shadow-md transition"
                >
                  <span>Explore Core & Executive Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition"
                >
                  <span>Get in Touch</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Education & Professional Track Record */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Education & Academic Background
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {activeFounder.education}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Professional Experience & Track Record
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {activeFounder.experience}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Origin Story & Long-Term Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Reason for Founding */}
          <div className="bg-slate-100/80 rounded-3xl p-8 sm:p-10 border border-slate-200">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">
                <Lightbulb className="w-3.5 h-3.5 text-teal-700" />
                The Origin Story
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                Reason for Co-Founding the Organization
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeFounder.founding_story}
              </p>
            </div>
          </div>

          {/* Long-term Vision */}
          <div className="bg-gradient-to-br from-teal-900 to-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-teal-700/50">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-800/80 text-teal-200 text-xs font-bold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5 text-amber-300" />
                Strategic Future Vision
              </div>
              <h3 className="text-2xl font-extrabold text-white">
                Vision for the Foundation
              </h3>
              <p className="text-sm text-teal-100 leading-relaxed">
                {activeFounder.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Message to the Youth Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-slate-950">
          <div className="absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10 pointer-events-none">
            <Heart className="w-96 h-96" />
          </div>

          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-950 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Founder's Direct Message to the Youth</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-950 leading-tight">
              A Personal Note From {activeFounder.name}
            </h3>

            <p className="text-sm sm:text-base text-amber-950 font-medium leading-relaxed">
              {activeFounder.message_to_youth}
            </p>

            <div className="pt-2">
              <Link
                to="/volunteer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-slate-950 text-white font-extrabold text-sm shadow-xl hover:bg-slate-900 transition"
              >
                <span>Join Our Youth Collective</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </Link>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};
