import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Clock,
  Heart,
  ArrowRight
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedinIcon, YoutubeIcon } from './SocialIcons';
import { useOrg } from '../context/OrgContext';
import { useAuth } from '../context/AuthContext';

export const Footer: React.FC = () => {
  const { settings } = useOrg();
  const { isAuthenticated } = useAuth();
  const currentYear = new Date().getFullYear();

  const orgName = settings?.org_name || 'ZARIYA';
  const tagline = settings?.tagline || 'The Unseen Hands • Empowering Lives, Transforming Communities';

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-13 h-13 rounded-full border-2 border-amber-400/50 bg-white p-0.5 shadow-md flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src="/cropped_circle_image.png"
                  alt="ZARIYA Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-2xl font-black tracking-tight text-amber-400 block font-serif">
                  {orgName}
                </span>
                <span className="text-xs font-bold text-blue-400 tracking-wider uppercase block mt-0.5">
                  The Unseen Hands
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {tagline}
            </p>

            <p className="text-xs text-slate-400 italic">
              "We believe that when you give young people the platform, skills, and community support, they will transform the future."
            </p>

            {/* Social Media Links */}
            <div className="flex items-center space-x-3 pt-2">
              {settings?.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 hover:border-teal-500 hover:text-teal-400 flex items-center justify-center transition"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              )}
              {settings?.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 hover:border-teal-500 hover:text-teal-400 flex items-center justify-center transition"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              )}
              {settings?.linkedin_url && (
                <a
                  href={settings.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 hover:border-teal-500 hover:text-teal-400 flex items-center justify-center transition"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              )}
              {settings?.youtube_url && (
                <a
                  href={settings.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 hover:border-teal-500 hover:text-teal-400 flex items-center justify-center transition"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-500" /> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-500" /> About Us
                </Link>
              </li>
              <li>
                <Link to="/founder" className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-500" /> Our Founders
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-500" /> Leadership & Team
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-500" /> Our Projects
                </Link>
              </li>
              <li>
                <Link to="/impact" className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-500" /> Impact & Metrics
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Opportunities & Community */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              Get Involved
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/volunteer" className="text-teal-400 font-semibold hover:text-teal-300 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-400" /> Become a Volunteer
                </Link>
              </li>
              <li>
                <Link to="/membership" className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-500" /> Join Membership
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-500" /> Upcoming Events
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-500" /> Photo & Video Gallery
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-teal-500" /> News & Stories
                </Link>
              </li>
              <li>
                <Link to="/donate" className="text-amber-400 font-semibold hover:text-amber-300 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-amber-400" /> Support & Donate
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              Headquarters
            </h3>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{settings?.address || '124 Community Way, Youth Hub Suite 4B, London, UK'}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`mailto:${settings?.email || 'contact@zariya.org'}`} className="hover:text-teal-300 transition">
                  {settings?.email || 'contact@zariya.org'}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`tel:${settings?.phone || '+442079460912'}`} className="hover:text-teal-300 transition">
                  {settings?.phone || '+44 20 7946 0912'}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{settings?.office_hours || 'Mon - Sat: 9:00 AM - 6:00 PM'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} <strong className="text-slate-300 font-semibold">{orgName}</strong>. All Rights Reserved. Built for community progress.
          </p>

          <div className="flex items-center space-x-6">
            <Link to="/privacy-policy" className="hover:text-teal-400 transition">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-teal-400 transition">
              Terms & Conditions
            </Link>
            <span>•</span>
            {isAuthenticated ? (
              <Link to="/admin/dashboard" className="hover:text-emerald-400 text-emerald-500 font-medium transition">
                Admin Console
              </Link>
            ) : (
              <Link to="/admin/login" className="hover:text-teal-400 transition">
                Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
