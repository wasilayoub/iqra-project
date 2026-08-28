import React, { useEffect, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { EventCard } from '../components/EventCard';
import { getEvents } from '../services/api';
import { Event } from '../types';
import { Calendar, Sparkles, Clock, CheckCircle } from 'lucide-react';

export const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed'>('upcoming');
  const [loading, setLoading] = useState(true);

  const fetchEventsData = async () => {
    setLoading(true);
    try {
      const data = await getEvents({ status: activeTab });
      setEvents(data);
    } catch (err) {
      console.error('Failed to load events:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEventsData();
  }, [activeTab]);

  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="bg-slate-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Engage & Connect</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Events & Community Gatherings
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Participate in our youth summits, coding hackathons, ecological restoration weekends, and career mentorship galas.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Upcoming vs Completed Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-200/80 border border-slate-300/60 shadow-inner">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-8 py-3 rounded-xl text-sm font-bold transition ${
                activeTab === 'upcoming'
                  ? 'bg-teal-700 text-white shadow-md'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`px-8 py-3 rounded-xl text-sm font-bold transition ${
                activeTab === 'completed'
                  ? 'bg-teal-700 text-white shadow-md'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              Past Completed Events
            </button>
          </div>
        </div>

        {/* Events List */}
        {loading ? (
          <div className="py-20 text-center text-slate-500">
            <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm">Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="py-20 text-center text-slate-500 bg-white rounded-3xl border border-slate-200 p-12">
            <Calendar className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <h3 className="text-lg font-bold text-slate-800">
              No {activeTab} events found
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Check back soon for new announcements or browse our past event archives.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} onRegistered={fetchEventsData} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
