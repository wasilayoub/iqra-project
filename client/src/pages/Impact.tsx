import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  TreePine,
  GraduationCap,
  Users,
  Calendar,
  Layers,
  HeartHandshake,
  MapPin,
  Clock,
  ArrowRight,
  Quote,
  CheckCircle2
} from 'lucide-react';
import { useOrg } from '../context/OrgContext';
import { SectionHeading } from '../components/SectionHeading';
import { ImpactCounter } from '../components/ImpactCounter';
import { getTestimonials } from '../services/api';
import { Testimonial } from '../types';

export const Impact: React.FC = () => {
  const { impactStats } = useOrg();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    const fetchImpactData = async () => {
      try {
        const testRes = await getTestimonials();
        setTestimonials(testRes);
      } catch (err) {
        console.error('Failed to load testimonials:', err);
      }
    };
    fetchImpactData();
  }, []);

  const stories = [
    {
      title: 'Bridging the Tech Gap for Secondary School Students',
      category: 'Education & STEM',
      before: 'In 2023, 75% of students in our partner inner-city school had never programmed a computer or experienced modern web development tools.',
      after: 'After completing our 16-week Digital Code Lab, 92% built functional websites and 34 students were placed in selective pre-apprenticeship programs.',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
      badge: '92% Proficiency'
    },
    {
      title: 'Urban Riverside Ecological Regeneration',
      category: 'Climate & Environment',
      before: 'A 2-mile riverbank corridor had suffered from accumulated municipal debris, soil erosion, and complete loss of indigenous shrub canopy.',
      after: 'Over 400 youth volunteers mobilized across 6 weekends, removed 8 tons of plastic refuse, and successfully planted 15,000 indigenous trees.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
      badge: '15,000 Trees Planted'
    },
    {
      title: 'Emergency Warmth & Nutrition Relief in Winter',
      category: 'Community Welfare',
      before: 'Over 500 low-income households in the district faced critical shortages of winter apparel and emergency groceries during peak freezing months.',
      after: 'Our youth volunteers packed and personally distributed 2,500 emergency warmth hampers and served over 10,000 hot meals across 15 shelters.',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80',
      badge: '10,000 Meals Served'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Header */}
      <section className="bg-slate-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Measurable Outcomes</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Our Community Impact
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Transparent, data-backed metrics and real-life transformation stories driven by youth action across education, ecology, and social welfare.
          </p>
        </div>
      </section>

      {/* Main Impact Statistics Grid (Animated Counters) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {impactStats.map((stat) => (
            <div
              key={stat.id || stat.stat_key}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 text-center flex flex-col justify-between group transform hover:-translate-y-1"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
                  <Sparkles className="w-6 h-6" />
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold text-teal-800">
                  <ImpactCounter
                    endValue={stat.numeric_value}
                    prefix={stat.prefix}
                    suffix={stat.suffix || '+'}
                  />
                </div>

                <h3 className="mt-2 text-base font-bold text-slate-900">
                  {stat.label}
                </h3>
              </div>

              <p className="mt-3 text-xs text-slate-500 line-clamp-2">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Before & After Transformation Case Studies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Tangible Results"
          title="Before & After Transformation Stories"
          subtitle="How our structured interventions solve grassroots community challenges from start to finish."
        />

        <div className="space-y-12">
          {stories.map((story, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8"
            >
              <div className="lg:col-span-4 aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 relative">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-slate-950/80 text-amber-300 backdrop-blur-md">
                  {story.badge}
                </span>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">
                  {story.category}
                </span>
                <h3 className="text-2xl font-bold text-slate-900">
                  {story.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 space-y-1">
                    <h4 className="text-xs font-bold text-rose-900 uppercase">The Challenge (Before)</h4>
                    <p className="text-xs text-rose-950/80 leading-relaxed">{story.before}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-1">
                    <h4 className="text-xs font-bold text-emerald-900 uppercase">The Outcome (After)</h4>
                    <p className="text-xs text-emerald-950/80 leading-relaxed">{story.after}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Beneficiary Testimonials Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Direct Voices"
            title="Beneficiary & Partner Testimonials"
            subtitle="Feedback from the students, educators, and community members we are honored to serve."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-slate-800/80 border border-slate-700 rounded-3xl p-8 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-teal-400 mb-4 opacity-50" />
                  <p className="text-slate-200 text-sm leading-relaxed italic">
                    "{test.quote}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-700 flex items-center gap-3">
                  {test.photo_url && (
                    <img
                      src={test.photo_url}
                      alt={test.name}
                      className="w-10 h-10 rounded-full object-cover border border-teal-400"
                    />
                  )}
                  <div>
                    <h4 className="text-sm font-bold text-white">{test.name}</h4>
                    <p className="text-xs text-teal-400">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Support Impact */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-3xl font-extrabold text-slate-900">
          Help Us Double Our Impact Next Year
        </h2>
        <p className="text-base text-slate-600">
          Whether through your volunteer hours or financial donation, every contribution directly touches real lives in the community.
        </p>
        <div className="pt-2 flex justify-center gap-4">
          <Link
            to="/volunteer"
            className="px-8 py-3.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-md transition"
          >
            Become a Volunteer
          </Link>
          <Link
            to="/donate"
            className="px-8 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md transition"
          >
            Support With a Donation
          </Link>
        </div>
      </section>
    </div>
  );
};
