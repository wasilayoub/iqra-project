import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  HeartHandshake,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  Phone,
  Mail,
  Heart
} from 'lucide-react';
import { useOrg } from '../context/OrgContext';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const { settings } = useOrg();
  const { isAuthenticated } = useAuth();

  const orgName = settings?.org_name || 'ZARIYA';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    {
      name: 'About',
      path: '/about',
      subLinks: [
        { name: 'About Us', path: '/about' },
        { name: 'Our Founders', path: '/founder' },
        { name: 'Our Members & Team', path: '/team' }
      ]
    },
    { name: 'Projects', path: '/projects' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Impact', path: '/impact' },
    { name: 'News', path: '/news' },
    { name: 'Membership', path: '/membership' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">



      {/* Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 ${scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-white/95 backdrop-blur-sm py-4.5 border-b border-slate-200/80 shadow-xs'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Name */}
          <Link to="/" className="flex items-center gap-3.5 group">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full border-2 border-amber-500/60 bg-white p-0.5 shadow-md flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 group-hover:border-emerald-600 transition duration-300 transform ring-2 ring-amber-400/20">
              <img
                src="/cropped_circle_image.png"
                alt="ZARIYA Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-amber-500 group-hover:text-amber-600 block leading-none font-serif transition-colors">
                {orgName}
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold text-blue-600 tracking-wider uppercase block mt-1">
                The Unseen Hands
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {navLinks.map((link) => {
              if (link.subLinks) {
                const isSubActive = isActive(link.path) || link.subLinks.some((s) => isActive(s.path));
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      className={`nav-link-item ${isSubActive ? 'nav-active text-emerald-700 font-bold' : 'text-slate-700 hover:text-emerald-700 font-semibold'} flex items-center gap-1 px-3.5 py-2.5 text-[15px] cursor-pointer`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-4 h-4 opacity-70" />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute top-full left-0 w-52 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2.5 mt-1 z-50 animate-in fade-in slide-in-from-top-2">
                        {link.subLinks.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            className={`block px-4 py-2.5 text-sm transition font-medium ${isActive(sub.path)
                              ? 'text-emerald-700 bg-emerald-50/80 font-bold border-l-3 border-emerald-600'
                              : 'text-slate-700 hover:text-emerald-700 hover:bg-slate-50'
                              }`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              const isLinkActive = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`nav-link-item ${isLinkActive ? 'nav-active text-emerald-700 font-bold' : 'text-slate-700 hover:text-emerald-700 font-semibold'} px-3.5 py-2.5 text-[15px]`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Action CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Become a Volunteer */}
            <Link
              to="/volunteer"
              className="inline-flex items-center justify-center w-[190px] gap-1.5 px-5 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs shadow-md border border-teal-500/30 transition transform hover:-translate-y-0.5"
              title="Join as a Volunteer"
            >
              <HeartHandshake className="w-4 h-4 text-amber-300" />
              <span>Become a Volunteer</span>
            </Link>

            {/* Prominent Donate Button */}
            <Link
              to="/donate"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs shadow-md border border-teal-500/30 transition transform hover:-translate-y-0.5"
            >
              <Heart className="w-4 h-4 text-amber-300" />
              <span>Donate</span>
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Link
              to="/donate"
              className="sm:hidden inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm"
              title="Donate"
            >
              <Heart className="w-3.5 h-3.5 fill-current mr-1" />
              <span>Donate</span>
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-700 hover:text-emerald-700 hover:bg-slate-100 focus:outline-none transition"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-4">
            <div className="grid grid-cols-1 gap-1">
              <Link
                to="/"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/about') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                About Us
              </Link>
              <Link
                to="/founder"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/founder') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                Our Founders
              </Link>
              <Link
                to="/team"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/team') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                Our Members & Team
              </Link>
              <Link
                to="/projects"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/projects') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                Our Projects
              </Link>
              <Link
                to="/events"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/events') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                Events
              </Link>
              <Link
                to="/gallery"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/gallery') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                Gallery
              </Link>
              <Link
                to="/impact"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/impact') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                Impact
              </Link>
              <Link
                to="/news"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/news') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                News & Updates
              </Link>
              <Link
                to="/membership"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/membership') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                Membership
              </Link>
              <Link
                to="/contact"
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold ${isActive('/contact') ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
                  }`}
              >
                Contact
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <Link
                to="/donate"
                className="w-full text-center bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-extrabold py-2.5 rounded-xl shadow-md text-xs flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 fill-current text-slate-950" />
                <span>Donate Now</span>
              </Link>

              <Link
                to="/volunteer"
                className="w-full text-center bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-800 font-semibold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-slate-200"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-teal-600" />
                <span>Become a Volunteer</span>
              </Link>

              <Link
                to="/admin/login"
                className="w-full text-center text-xs text-slate-500 hover:text-slate-800 py-1 font-medium"
              >
                Admin Management Portal
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
