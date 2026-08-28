import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TeamCard } from '../components/TeamCard';
import { getTeamMembers } from '../services/api';
import { TeamMember } from '../types';
import { Sparkles, Users, Award, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';

export const Team: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Core Members' | 'Executive Members' | 'Volunteers'>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const data = await getTeamMembers();
        setMembers(data);
      } catch (err) {
        console.error('Failed to load team members:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);

  const coreMembers = members.filter(
    (m) =>
      m.category?.toLowerCase().includes('core') ||
      m.category?.toLowerCase().includes('leadership')
  );

  const execMembers = members.filter(
    (m) =>
      m.category?.toLowerCase().includes('exec') ||
      m.category?.toLowerCase().includes('coordination') ||
      m.category?.toLowerCase().includes('outreach') ||
      m.category?.toLowerCase().includes('technology')
  );

  const volunteerMembers = members.filter(
    (m) =>
      m.category?.toLowerCase().includes('volunt')
  );

  const categories = [
    { id: 'All', label: 'All Members', count: members.length },
    { id: 'Core Members', label: 'Core Members', count: coreMembers.length },
    { id: 'Executive Members', label: 'Executive Members', count: execMembers.length },
    { id: 'Volunteers', label: 'Volunteers', count: volunteerMembers.length }
  ] as const;

  const getActiveList = () => {
    if (activeCategory === 'Core Members') return coreMembers;
    if (activeCategory === 'Executive Members') return execMembers;
    if (activeCategory === 'Volunteers') return volunteerMembers;
    return members;
  };

  const filteredMembers = getActiveList();

  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="bg-slate-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Dedicated Changemakers</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Our Members & Leadership
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Discover the 3 pillars of our organizational structure: Core Members, Executive Members, and Grassroots Volunteers.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/founder"
              className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition flex items-center gap-2"
            >
              <span>View Founders Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/volunteer"
              className="px-6 py-2.5 rounded-full bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition flex items-center gap-2 shadow-lg"
            >
              <span>Become a Volunteer</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Directory & 3 Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 rounded-full text-xs font-bold transition shadow-sm flex items-center gap-2 ${
                activeCategory === cat.id
                  ? 'bg-teal-700 text-white shadow-md shadow-teal-700/20 scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                  activeCategory === cat.id
                    ? 'bg-teal-900/60 text-teal-200'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-20 text-center text-slate-500">
            <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm font-semibold">Loading members directory...</p>
          </div>
        ) : activeCategory === 'All' ? (
          /* Grouped 3 Sections View */
          <div className="space-y-16">
            {/* 1. Core Members Section */}
            {coreMembers.length > 0 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
                      <ShieldCheck className="w-4 h-4 text-teal-700" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">
                        1. Core Members
                      </h2>
                      <p className="text-xs text-slate-500">
                        Strategic governance, institutional policy, financial controllership, and foundation leadership.
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full self-start sm:self-center">
                    {coreMembers.length} Members
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {coreMembers.map((member) => (
                    <TeamCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            )}

            {/* 2. Executive Members Section */}
            {execMembers.length > 0 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                      <Award className="w-4 h-4 text-amber-700" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">
                        2. Executive Members
                      </h2>
                      <p className="text-xs text-slate-500">
                        Directors of education, technology infrastructure, media communications, and institutional partnerships.
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full self-start sm:self-center">
                    {execMembers.length} Members
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {execMembers.map((member) => (
                    <TeamCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            )}

            {/* 3. Volunteers Section */}
            {volunteerMembers.length > 0 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                      <HeartHandshake className="w-4 h-4 text-emerald-700" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">
                        3. Volunteers & Mobilizers
                      </h2>
                      <p className="text-xs text-slate-500">
                        Field coordination, youth mentoring, climate action tree drives, and community health relief.
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full self-start sm:self-center">
                    {volunteerMembers.length} Members
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {volunteerMembers.map((member) => (
                    <TeamCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : filteredMembers.length === 0 ? (
          <div className="py-20 text-center text-slate-500 bg-white rounded-2xl border border-slate-200 p-8">
            <Users className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <h3 className="text-lg font-bold text-slate-700">No members found in this category</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </section>

      {/* CTA Join */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase">
            Get Involved
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Want to Join As a Member or Volunteer?
          </h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Whether you are a student, young professional, or community enthusiast, there is a place for you in our mission.
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-4">
            <Link
              to="/volunteer"
              className="px-6 py-3 rounded-full bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md transition"
            >
              Apply as Volunteer
            </Link>
            <Link
              to="/membership"
              className="px-6 py-3 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md transition"
            >
              Apply for Foundation Membership
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
