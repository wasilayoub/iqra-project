import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Upload, Calendar, Users, CheckCircle2, Eye } from 'lucide-react';
import { getEvents, createEvent, updateEvent, deleteEvent, getEventRegistrations, uploadFile } from '../../services/api';
import { Event, EventRegistration } from '../../types';

export const ManageEvents: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [editingEvent, setEditingEvent] = useState<Partial<Event> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Registrations Modal
  const [registrationsModal, setRegistrationsModal] = useState<{ open: boolean; eventTitle: string; list: EventRegistration[] }>({
    open: false,
    eventTitle: '',
    list: []
  });

  const fetchEventsList = async () => {
    try {
      const data = await getEvents();
      setEvents(data);
    } catch (err) {
      console.error('Failed to load events:', err);
    }
  };

  useEffect(() => {
    fetchEventsList();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      try {
        const url = await uploadFile(e.target.files[0]);
        setEditingEvent((prev) => ({ ...prev, image_url: url }));
      } catch (err) {
        console.error('Photo upload failed:', err);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent?.title) return;

    setLoading(true);
    try {
      if (isNew) {
        await createEvent(editingEvent);
        setFeedback('Event created successfully!');
      } else {
        await updateEvent(editingEvent.id!, editingEvent);
        setFeedback('Event updated successfully!');
      }
      setEditingEvent(null);
      setIsNew(false);
      fetchEventsList();
      setTimeout(() => setFeedback(''), 3000);
    } catch (err) {
      console.error('Failed to save event:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await deleteEvent(id);
        fetchEventsList();
      } catch (err) {
        console.error('Failed to delete event:', err);
      }
    }
  };

  const handleViewRegistrations = async (event: Event) => {
    try {
      const list = await getEventRegistrations(event.id!);
      setRegistrationsModal({
        open: true,
        eventTitle: event.title,
        list
      });
    } catch (err) {
      console.error('Failed to load registrations:', err);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Manage Events</h1>
          <p className="text-xs text-slate-400 mt-1">
            Create upcoming workshops, manage registrations, and post completed event results.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingEvent({
              title: '',
              slug: '',
              date: '2026-10-15',
              time: '10:00 AM - 4:00 PM',
              location: 'Youth Community Center, London',
              image_url: '',
              description: '',
              organizer: 'ZARIYA Leadership Committee',
              max_participants: 150,
              current_participants: 0,
              status: 'upcoming',
              results_summary: '',
              gallery_urls: '[]',
              featured: 1
            });
            setIsNew(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" /> Create New Event
        </button>
      </div>

      {feedback && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> {feedback}
        </div>
      )}

      {/* Editor Modal/Form */}
      {editingEvent && (
        <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-white">
              {isNew ? 'Create New Event' : `Edit: ${editingEvent.title}`}
            </h3>
            <button
              onClick={() => {
                setEditingEvent(null);
                setIsNew(false);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-300 mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  value={editingEvent.title || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Status</label>
                <select
                  value={editingEvent.status || 'upcoming'}
                  onChange={(e) => setEditingEvent({ ...editingEvent, status: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                >
                  <option value="upcoming">Upcoming Event</option>
                  <option value="completed">Past / Completed Event</option>
                </select>
              </div>
            </div>

            {/* Cover Image */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Cover Image URL / Upload</label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={editingEvent.image_url || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, image_url: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
                <label className="cursor-pointer px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 shrink-0">
                  <Upload className="w-4 h-4 text-teal-400" />
                  <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Date</label>
                <input
                  type="text"
                  value={editingEvent.date || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, date: e.target.value })}
                  placeholder="2026-10-15"
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Time</label>
                <input
                  type="text"
                  value={editingEvent.time || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, time: e.target.value })}
                  placeholder="10:00 AM - 4:00 PM"
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Location</label>
                <input
                  type="text"
                  value={editingEvent.location || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, location: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Max Capacity</label>
                <input
                  type="number"
                  value={editingEvent.max_participants || 100}
                  onChange={(e) => setEditingEvent({ ...editingEvent, max_participants: parseInt(e.target.value) || 100 })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Organizer / Committee</label>
              <input
                type="text"
                value={editingEvent.organizer || ''}
                onChange={(e) => setEditingEvent({ ...editingEvent, organizer: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Description</label>
              <textarea
                rows={3}
                value={editingEvent.description || ''}
                onChange={(e) => setEditingEvent({ ...editingEvent, description: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Post-Event Results / Summary (For Past Events)</label>
              <textarea
                rows={2}
                value={editingEvent.results_summary || ''}
                onChange={(e) => setEditingEvent({ ...editingEvent, results_summary: e.target.value })}
                placeholder="Highlights, participant turnout, outcomes achieved..."
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingEvent(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Event
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Events List */}
      <div className="space-y-4">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-slate-950 rounded-2xl p-5 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={event.image_url}
                alt={event.title}
                className="w-16 h-12 rounded-xl object-cover shrink-0 border border-slate-700"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      event.status === 'upcoming'
                        ? 'bg-teal-500/20 text-teal-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {event.status}
                  </span>
                  <span className="text-slate-400 text-xs">{event.date} • {event.time}</span>
                </div>
                <h4 className="text-sm font-bold text-white mt-0.5">{event.title}</h4>
                <p className="text-xs text-slate-400">{event.location} • {event.current_participants}/{event.max_participants} Registered</p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={() => handleViewRegistrations(event)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-teal-400 text-xs font-bold flex items-center gap-1.5"
                title="View Registrations"
              >
                <Users className="w-3.5 h-3.5" /> Registrations ({event.current_participants})
              </button>
              <button
                onClick={() => {
                  setEditingEvent(event);
                  setIsNew(false);
                }}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-teal-400"
                title="Edit Event"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(event.id!)}
                className="p-2 rounded-xl bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                title="Delete Event"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Registrations Modal */}
      {registrationsModal.open && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Registered Participants</h3>
                <p className="text-xs text-slate-400">{registrationsModal.eventTitle}</p>
              </div>
              <button
                onClick={() => setRegistrationsModal({ open: false, eventTitle: '', list: [] })}
                className="p-2 rounded-xl text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3">
              {registrationsModal.list.length === 0 ? (
                <p className="text-center text-xs text-slate-500 py-10">No registrations received yet for this event.</p>
              ) : (
                registrationsModal.list.map((reg) => (
                  <div
                    key={reg.id}
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between font-bold text-white">
                      <span>{reg.full_name} (Age: {reg.age})</span>
                      <span className="text-slate-400 text-[10px]">{reg.created_at}</span>
                    </div>
                    <div className="text-slate-400">
                      Email: <span className="text-teal-400">{reg.email}</span> • Phone: <span>{reg.phone}</span>
                    </div>
                    {reg.notes && (
                      <div className="text-slate-500 italic pt-1">
                        Note: {reg.notes}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setRegistrationsModal({ open: false, eventTitle: '', list: [] })}
                className="px-5 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
