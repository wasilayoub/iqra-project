import React from 'react';
import { Briefcase, Award } from 'lucide-react';
import { LinkedinIcon, TwitterIcon } from './SocialIcons';
import { TeamMember } from '../types';

interface TeamCardProps {
  member: TeamMember;
}

export const TeamCard: React.FC<TeamCardProps> = ({ member }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group transform hover:-translate-y-1">
      {/* Photo */}
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img
          src={member.photo_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80'}
          alt={member.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80';
          }}
        />
        <div className="absolute top-3 right-3 flex gap-2">
          {member.social_linkedin && (
            <a
              href={member.social_linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/90 text-slate-800 hover:text-teal-700 hover:bg-white flex items-center justify-center shadow-md transition"
              aria-label={`${member.name} LinkedIn`}
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          )}
          {member.social_twitter && (
            <a
              href={member.social_twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/90 text-slate-800 hover:text-teal-700 hover:bg-white flex items-center justify-center shadow-md transition"
              aria-label={`${member.name} Twitter`}
            >
              <TwitterIcon className="w-4 h-4" />
            </a>
          )}
        </div>

        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-teal-300 backdrop-blur-md">
            {member.category}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition">
            {member.name}
          </h3>
          <p className="text-sm font-semibold text-teal-700 mt-0.5">
            {member.position}
          </p>
          <p className="text-xs text-slate-600 mt-3 leading-relaxed">
            {member.bio}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
          {member.responsibilities && (
            <div className="flex items-start gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
              <span><strong>Role:</strong> {member.responsibilities}</span>
            </div>
          )}
          {member.skills && (
            <div className="flex items-start gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
              <span><strong>Skills:</strong> {member.skills}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
