import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group">
      <Quote className="w-10 h-10 text-teal-100 absolute top-6 right-6 group-hover:text-teal-200 transition" />
      
      <div>
        {/* Star Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(testimonial.rating || 5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
          ))}
        </div>

        <p className="text-slate-700 text-base leading-relaxed italic relative z-10">
          "{testimonial.quote}"
        </p>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-3">
        {testimonial.photo_url ? (
          <img
            src={testimonial.photo_url}
            alt={testimonial.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-teal-500 shadow-sm"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-800 font-bold flex items-center justify-center text-sm">
            {testimonial.name.slice(0, 2).toUpperCase()}
          </div>
        )}
        <div>
          <h4 className="text-sm font-bold text-slate-900">{testimonial.name}</h4>
          <p className="text-xs text-teal-700 font-semibold">{testimonial.role}</p>
          {testimonial.project_context && (
            <span className="text-[11px] text-slate-400 block mt-0.5">
              {testimonial.project_context}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
