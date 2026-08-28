import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  HeartHandshake,
  Sparkles,
  Users,
  Calendar,
  Layers,
  Award,
  TreePine,
  GraduationCap,
  Quote,
  CheckCircle,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Heart,
  Phone
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedinIcon, YoutubeIcon, TwitterIcon } from '../components/SocialIcons';
import { useOrg } from '../context/OrgContext';
import { SectionHeading } from '../components/SectionHeading';
import { ImpactCounter } from '../components/ImpactCounter';
import { ProjectCard } from '../components/ProjectCard';
import { EventCard } from '../components/EventCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { Lightbox } from '../components/Lightbox';
import {
  getProjects,
  getEvents,
  getFounders,
  getTestimonials,
  getNews,
  getGalleryAlbums
} from '../services/api';
import { Project, Event, FounderProfile, Testimonial, NewsPost, GalleryAlbum, GalleryItem } from '../types';

export const Home: React.FC = () => {
  const { settings, impactStats } = useOrg();
  const [projects, setProjects] = useState<Project[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [founders, setFounders] = useState<FounderProfile[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [news, setNews] = useState<NewsPost[]>([]);
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);

  // Lightbox state for gallery preview
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projRes, evRes, fRes, testRes, newsRes, galRes] = await Promise.all([
          getProjects({ featured: 1 }),
          getEvents({ status: 'upcoming' }),
          getFounders(),
          getTestimonials(),
          getNews({ published: 1 }),
          getGalleryAlbums()
        ]);

        setProjects(projRes.slice(0, 3));
        setEvents(evRes.slice(0, 2));
        setFounders(fRes);
        setTestimonials(testRes.slice(0, 3));
        setNews(newsRes.slice(0, 3));
        setAlbums(galRes.slice(0, 4));

        // Prepare flat list of items for lightbox
        const flatItems: GalleryItem[] = [];
        galRes.forEach((alb) => {
          if (alb.items) flatItems.push(...alb.items);
        });
        setLightboxItems(flatItems.slice(0, 12));
      } catch (err) {
        console.error('Failed to load home page dynamic data:', err);
      }
    };
    fetchData();
  }, []);

  const orgName = settings?.org_name || 'ZARIYA';
  const tagline = settings?.tagline || 'The Unseen Hands • Empowering Lives, Transforming Communities';
  const shortIntro =
    settings?.short_intro ||
    'ZARIYA (The Unseen Hands) is a grassroots non-profit youth organisation and foundation committed to unlocking human potential through education, leadership development, community service, and environmental stewardship.';

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="space-y-24 pb-20">
      {/* ==================================================== */}
      {/* 1. HERO SECTION */}
      {/* ==================================================== */}
      <section className="relative overflow-hidden bg-slate-950 text-white min-h-[85vh] flex items-center">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2000&q=80"
            alt="Young leaders collaborating"
            className="w-full h-full object-cover object-center opacity-25 scale-105 transform animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-teal-950/60" />
          <div className="absolute inset-0 bg-radial-at-c from-teal-500/10 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Youth Empowerment • NGO & Youth-club</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Empowering Youth.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-300 to-amber-300">
                Transforming Lives.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl">
              {tagline}
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              {shortIntro}
            </p>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <Link
                to="/donate"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs shadow-md border border-teal-500/30 transition transform hover:-translate-y-0.5"
              >
                <Heart className="w-4 h-4 text-amber-300" />
                <span>Donate Now</span>
              </Link>

              <Link
                to="/volunteer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs shadow-md border border-teal-500/30 transition transform hover:-translate-y-0.5"
              >
                <HeartHandshake className="w-4 h-4 text-amber-300" />
                <span>Become a Volunteer</span>
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs backdrop-blur-md border border-white/20 transition transform hover:-translate-y-0.5"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Trust Markers */}
            <div className="pt-8 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Registered Youth Non-Profit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-teal-400" />
                <span>100% Transparent Governance</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Community Impact Driven</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 hidden lg:flex flex-col items-center justify-center gap-4">
            <h3 className="text-white/80 font-bold text-sm tracking-widest uppercase mb-2">Connect With Us</h3>
            <div className="flex flex-col gap-3 w-48">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-5 py-3 bg-white/5 hover:bg-teal-500/20 text-slate-300 hover:text-white border border-white/10 hover:border-teal-500/30 rounded-xl backdrop-blur-sm transition-all group">
                <InstagramIcon className="w-5 h-5 text-teal-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-sm">Instagram</span>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-5 py-3 bg-white/5 hover:bg-teal-500/20 text-slate-300 hover:text-white border border-white/10 hover:border-teal-500/30 rounded-xl backdrop-blur-sm transition-all group">
                <FacebookIcon className="w-5 h-5 text-teal-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-sm">Facebook</span>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-5 py-3 bg-white/5 hover:bg-teal-500/20 text-slate-300 hover:text-white border border-white/10 hover:border-teal-500/30 rounded-xl backdrop-blur-sm transition-all group">
                <TwitterIcon className="w-5 h-5 text-teal-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-sm">Twitter</span>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-5 py-3 bg-white/5 hover:bg-teal-500/20 text-slate-300 hover:text-white border border-white/10 hover:border-teal-500/30 rounded-xl backdrop-blur-sm transition-all group">
                <LinkedinIcon className="w-5 h-5 text-teal-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-sm">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 2. IMPACT STATS COUNTERS */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-100 grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          {impactStats.slice(0, 4).map((stat) => (
            <div key={stat.id || stat.stat_key} className="text-center pt-6 lg:pt-0 first:pt-0">
              <div className="text-3xl sm:text-5xl font-extrabold text-teal-700">
                <ImpactCounter
                  endValue={stat.numeric_value}
                  prefix={stat.prefix}
                  suffix={stat.suffix || '+'}
                />
              </div>
              <h4 className="mt-2 text-sm sm:text-base font-bold text-slate-900">
                {stat.label}
              </h4>
              <p className="mt-1 text-xs text-slate-500 max-w-xs mx-auto line-clamp-2">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 3. ABOUT US PREVIEW */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold uppercase tracking-wider">
              About Our Foundation
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Building a Platform Where Every Young Person Can Lead.
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              {settings?.about_who_we_are ||
                'IQRA Youth Foundation is a dynamic youth-driven non-profit collective founded to bridge educational, socio-economic, and leadership disparities in underserved urban and rural communities.'}
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Quality Education & Digital Literacy</h4>
                  <p className="text-xs text-slate-500">Free technical bootcamps, school sponsorships, and mentorship circles.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Environmental Action & Climate Resilience</h4>
                  <p className="text-xs text-slate-500">Mass tree plantations, community gardens, and sustainable living campaigns.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Civic Leadership & Community Relief</h4>
                  <p className="text-xs text-slate-500">Rapid food aid, winter welfare kits, and ethical youth governance forums.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-800 group"
              >
                <span>Read Our Full Story & Mission</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                alt="Youth learning together"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Accent Floating Card */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-slate-900 text-white p-6 rounded-2xl shadow-xl max-w-xs border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-2xl font-extrabold block text-amber-300">100%</span>
                  <span className="text-xs text-slate-300 font-medium">Volunteer-driven initiative</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 4. 3 FOUNDERS PREVIEW SECTION */}
      {/* ==================================================== */}
      {founders.length > 0 && (
        <section className="bg-slate-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Executive Leadership</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Visionary Founders Behind ZARIYA
              </h2>
              <p className="mt-3 text-slate-300 text-sm sm:text-base">
                Meet the 3 pioneering changemakers who founded this youth collective to transform lives, bridge opportunities, and build community resilience.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {founders.map((f, idx) => (
                <div
                  key={f.id || idx}
                  className="bg-slate-950 rounded-3xl p-6 border border-slate-800 flex flex-col justify-between hover:border-teal-500/50 transition duration-300 group shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 relative">
                      <img
                        src={f.photo_url}
                        alt={f.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-teal-600/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        Founder #{idx + 1}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition">
                        {f.name}
                      </h3>
                      <p className="text-xs font-semibold text-teal-400 mt-0.5">
                        {f.designation}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5 pt-1.5 border-t border-slate-900">
                        {f.phone && (
                          <a
                            href={`tel:${f.phone}`}
                            className="inline-flex items-center gap-1 text-xs font-mono text-slate-300 hover:text-amber-400 transition font-semibold"
                          >
                            <Phone className="w-3 h-3 text-teal-400" />
                            <span>{f.phone}</span>
                          </a>
                        )}
                        {f.instagram_url && (
                          <a
                            href={f.instagram_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-pink-400 hover:text-pink-300 transition font-semibold"
                          >
                            <InstagramIcon className="w-3 h-3 text-pink-400" />
                            <span>Instagram</span>
                          </a>
                        )}
                      </div>
                    </div>

                    <blockquote className="text-xs text-slate-300 italic bg-slate-900/60 p-3.5 rounded-xl border-l-2 border-teal-500 line-clamp-3">
                      "{f.quote}"
                    </blockquote>

                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {f.bio}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <Link
                      to="/founder"
                      className="text-xs font-bold text-teal-400 hover:text-teal-300 flex items-center gap-1 transition"
                    >
                      <span>Read Story & Vision</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                    </Link>
                    <Link
                      to="/team"
                      className="text-[11px] text-slate-400 hover:text-white transition"
                    >
                      Team →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                to="/founder"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-teal-600 hover:bg-teal-500 text-white text-sm font-bold shadow-lg transition"
              >
                <span>Explore All Founders Profiles & Visions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ==================================================== */}
      {/* 5. FEATURED PROJECTS */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Activities"
          title="Featured Community Projects"
          subtitle="Explore key long-term initiatives transforming education, green spaces, and youth livelihoods."
          actionText="View All Projects"
          actionHref="/projects"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 6. UPCOMING EVENTS */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Mark Your Calendar"
          title="Upcoming Events & Workshops"
          subtitle="Join our interactive summits, community clean-up drives, and youth hackathons."
          actionText="View All Events"
          actionHref="/events"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 7. GALLERY HIGHLIGHTS */}
      {/* ==================================================== */}
      <section className="bg-slate-100/70 py-20 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Moments in Action"
            title="Recent Gallery Highlights"
            subtitle="Glimpses of youth collaboration, field workshops, tree planting, and community service."
            actionText="View Full Gallery"
            actionHref="/gallery"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {lightboxItems.slice(0, 8).map((item, idx) => (
              <div
                key={idx}
                onClick={() => handleOpenLightbox(idx)}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition duration-300"
              >
                <img
                  src={item.media_url}
                  alt={item.caption || 'Activity photo'}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white text-xs font-semibold line-clamp-2">
                    {item.caption || 'View Image'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Lightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : lightboxItems.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < lightboxItems.length - 1 ? prev + 1 : 0))}
      />

      {/* ==================================================== */}
      {/* 8. VOLUNTEER CALL TO ACTION BANNER */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-teal-900 via-teal-800 to-slate-900 text-white p-8 sm:p-14 shadow-2xl">
          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
              Join The Movement
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Ready to Make a Real Difference in Your Community?
            </h2>

            <p className="text-base text-slate-300 leading-relaxed">
              Whether you are a student, teacher, designer, coder, or community organizer, your passion and energy can empower hundreds of young people.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/volunteer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-base shadow-lg transition transform hover:-translate-y-0.5"
              >
                <HeartHandshake className="w-5 h-5 text-slate-950" />
                <span>Apply as a Volunteer</span>
              </Link>

              <Link
                to="/membership"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm backdrop-blur-md transition"
              >
                <span>Explore Membership Tiers</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 9. TESTIMONIALS */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Voices of Impact"
          title="What Our Community Says"
          subtitle="Real stories and heartfelt feedback from volunteers, student beneficiaries, and community partners."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <TestimonialCard key={test.id} testimonial={test} />
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 10. LATEST NEWS & UPDATES */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Latest News"
          title="Stories, Announcements & Updates"
          subtitle="Stay informed about our latest accomplishments, program launches, and press releases."
          actionText="Visit Blog"
          actionHref="/news"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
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

              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <div className="text-xs text-slate-500 mb-2">
                    {post.date} • By {post.author}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  <Link
                    to={`/news/${post.slug || post.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-800"
                  >
                    <span>Read Full Article</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 11. DONATION / SUPPORT BANNER */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-tr from-amber-500 via-amber-600 to-amber-700 rounded-3xl p-8 sm:p-12 text-slate-950 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-slate-950 text-amber-300 text-xs font-bold uppercase tracking-wider">
              100% Tax Deductible
            </span>
            <h3 className="text-3xl font-extrabold text-slate-950">
              Fuel the Next Generation of Youth Leaders
            </h3>
            <p className="text-sm text-amber-950 font-medium leading-relaxed">
              Your donation funds laptops for coding students, books for library pods, and saplings for urban tree planting campaigns.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <Link
              to="/donate"
              className="px-8 py-4 rounded-full bg-slate-950 hover:bg-slate-900 text-white font-extrabold text-sm shadow-xl transition transform hover:-translate-y-0.5 text-center"
            >
              Donate & Support Now
            </Link>
            <Link
              to="/contact"
              className="px-6 py-4 rounded-full bg-white/30 hover:bg-white/40 text-slate-950 font-bold text-sm transition text-center"
            >
              Corporate Sponsorships
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
