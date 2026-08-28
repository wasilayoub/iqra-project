import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, HeartHandshake, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      {/* Project Cover Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={project.image_url}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-teal-800 backdrop-blur-md shadow-sm">
            {project.category}
          </span>
          {project.status && (
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md ${
              project.status === 'Active'
                ? 'bg-emerald-500/90 text-white'
                : 'bg-slate-800/80 text-white'
            }`}>
              {project.status}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>{project.location}</span>
            <span className="mx-1">•</span>
            <span>{project.date}</span>
          </div>

          <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition line-clamp-2">
            {project.title}
          </h3>

          <p className="mt-2 text-sm text-slate-600 line-clamp-3 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Metrics & Action Link */}
        <div className="mt-6 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs text-slate-600 mb-3">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-teal-600" />
              <strong>{project.beneficiaries_count.toLocaleString()}+</strong> Beneficiaries
            </span>
            <span className="flex items-center gap-1">
              <HeartHandshake className="w-3.5 h-3.5 text-amber-500" />
              <strong>{project.volunteers_count}</strong> Volunteers
            </span>
          </div>

          <Link
            to={`/projects/${project.slug || project.id}`}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-50 group-hover:bg-teal-700 group-hover:text-white text-slate-800 font-semibold text-sm transition"
          >
            <span>Explore Project</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
          </Link>
        </div>
      </div>
    </div>
  );
};
