import React from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  HeartHandshake,
  CheckCircle2,
  Users,
  Award,
  Globe,
  Sparkles,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { useOrg } from '../context/OrgContext';
import { SectionHeading } from '../components/SectionHeading';

export const About: React.FC = () => {
  const { settings } = useOrg();

  const parseJsonList = (val: any): string[] => {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    try {
      return JSON.parse(val);
    } catch {
      return [val];
    }
  };

  const values = parseJsonList(settings?.about_values);
  const objectives = parseJsonList(settings?.about_objectives);
  const workAreas = parseJsonList(settings?.about_work_areas);
  const communities = parseJsonList(settings?.about_communities_served);

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Header */}
      <section className="relative bg-slate-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2000&q=80"
            alt="Community team background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>About ZARIYA • The Unseen Hands</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Nurturing Tomorrow's Leaders Today
          </h1>
          <p className="mt-4 text-lg text-slate-300 leading-relaxed">
            Discover our origin story, core mission, operating principles, and the community impact we build every single day.
          </p>
        </div>
      </section>

      {/* 1. Who We Are & Our Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold uppercase tracking-wider">
              Who We Are
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              A Grassroots Platform Built By Youth, For Youth.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {settings?.about_who_we_are ||
                'ZARIYA (The Unseen Hands) is a dynamic youth-driven non-profit collective founded to bridge educational, socio-economic, and leadership disparities in underserved urban and rural communities.'}
            </p>

            <div className="p-6 rounded-2xl bg-teal-50/70 border border-teal-100 space-y-2">
              <h3 className="text-sm font-bold text-teal-950 uppercase tracking-wider">Why We Started</h3>
              <p className="text-sm text-teal-900/90 leading-relaxed">
                {settings?.about_why_started ||
                  'We witnessed firsthand how brilliant young minds lacked mentorship, equal opportunities, and platforms to express their potential. We started ZARIYA to replace barriers with open doors.'}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80"
                alt="Youth working in code lab"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-slate-500 italic text-center">
              Our inaugural youth cohort during the 2020 foundation launch workshop.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Our Detailed Origin Story */}
      <section className="bg-slate-100/60 py-20 border-y border-slate-200/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">
            Our Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            From a Weekend Reading Pod to a Regional Youth Movement
          </h2>
          <div className="text-base sm:text-lg text-slate-700 leading-relaxed text-left space-y-4 pt-4 bg-white p-8 sm:p-12 rounded-3xl shadow-sm border border-slate-200">
            <p>
              {settings?.about_story ||
                'Established in 2020 by a cohort of passionate university graduates and community organizers, our journey began with a single weekend reading club in a local community center. Over the years, the initiative scaled into an international movement reaching thousands of young minds with impactful programs in coding, vocational training, and green action.'}
            </p>
            <p>
              Today, our teams operate across multiple city sectors, providing free after-school computing labs, emergency winter relief, tree restoration campaigns, and annual youth leadership summits.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="bg-gradient-to-br from-teal-900 to-teal-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Our Mission</h3>
              <p className="text-slate-300 text-base leading-relaxed">
                {settings?.about_mission ||
                  'To nurture, educate, and empower young leaders from diverse backgrounds with the skills, empathy, and resources needed to lead systemic community transformation.'}
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-teal-800/60 text-xs text-teal-400 font-semibold">
              Action-driven • Accessible • Transparent
            </div>
          </div>

          {/* Vision Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Our Vision</h3>
              <p className="text-slate-300 text-base leading-relaxed">
                {settings?.about_vision ||
                  'A world where every young person has unfettered access to world-class education, ethical leadership pathways, and the agency to shape an equitable, sustainable future.'}
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-800 text-xs text-amber-400 font-semibold">
              Inclusivity • Innovation • Stewardship
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Guiding Principles"
          title="The Core Values That Drive Us"
          subtitle="Everything we design and deliver is grounded in an unwavering commitment to youth potential and integrity."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((val, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 font-bold text-sm">
                0{idx + 1}
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">{val}</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Guiding our teams across operational decisions and community interactions.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Our Objectives & Target Goals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-14 shadow-2xl">
          <SectionHeading
            badge="Strategic Milestones"
            title="Our 2030 Organisational Objectives"
            subtitle="Clear, measurable benchmarks to track our grassroots progress over the coming decade."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {objectives.map((obj, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-start gap-4"
              >
                <CheckCircle2 className="w-6 h-6 text-teal-400 shrink-0 mt-0.5" />
                <span className="text-slate-200 text-sm font-medium leading-relaxed">
                  {obj}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Areas We Work In & Communities We Serve */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Work Sectors */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold uppercase tracking-wider">
              Focus Sectors
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Areas We Work In
            </h3>
            <div className="space-y-3">
              {workAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3 shadow-sm"
                >
                  <div className="w-2 h-2 rounded-full bg-teal-600"></div>
                  <span className="text-sm font-bold text-slate-800">{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Communities Served */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider">
              Our Reach
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Communities We Serve
            </h3>
            <div className="space-y-3">
              {communities.map((comm, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3 shadow-sm"
                >
                  <Users className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="text-sm font-semibold text-slate-800">{comm}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet Team CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
          <h3 className="text-2xl font-bold text-slate-900">Want to meet the people behind our work?</h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Get to know our founders, core team, executive coordinators, and youth volunteers.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Link
              to="/founder"
              className="px-6 py-3 rounded-full bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition"
            >
              Our Founders
            </Link>
            <Link
              to="/team"
              className="px-6 py-3 rounded-full bg-teal-700 text-white font-bold text-sm hover:bg-teal-800 transition"
            >
              Meet Our Members
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
