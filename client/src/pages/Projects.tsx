import React, { useEffect, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { getProjects } from '../services/api';
import { Project } from '../types';
import { Search, Sparkles, Filter, Layers } from 'lucide-react';

export const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const categories = [
    'All',
    'Education',
    'Environment',
    'Youth Development',
    'Women Empowerment',
    'Community Service',
    'Health Awareness',
    'Skill Development',
    'Social Awareness'
  ];

  const fetchProjectsData = async () => {
    setLoading(true);
    try {
      const data = await getProjects({
        category: category !== 'All' ? category : undefined,
        search: search ? search : undefined
      });
      setProjects(data);
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectsData();
  }, [category]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProjectsData();
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="bg-slate-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Community Initiatives</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Our Grassroots Projects
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Explore our continuous interventions across digital education, tree planting, women leadership, and emergency community relief.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search & Category Filter Toolbar */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-10 space-y-4">
          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="relative max-w-lg">
            <input
              type="text"
              placeholder="Search projects by title, keyword, or city..."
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

          {/* Category Chips */}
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

        {/* Project Grid */}
        {loading ? (
          <div className="py-20 text-center text-slate-500">
            <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm">Loading projects...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="py-20 text-center text-slate-500 bg-white rounded-3xl border border-slate-200 p-12">
            <Layers className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No projects match your filter</h3>
            <p className="text-xs text-slate-500 mt-1">Try choosing another category or clearing your search term.</p>
            <button
              onClick={() => {
                setCategory('All');
                setSearch('');
              }}
              className="mt-4 px-5 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
