import React, { useEffect, useState } from 'react';
import {
  HeartHandshake,
  Search,
  CheckCircle2,
  Clock,
  Archive,
  Trash2,
  Edit2,
  Save,
  X,
  Phone,
  Mail,
  MapPin,
  Award
} from 'lucide-react';
import { getVolunteers, updateVolunteerStatus, deleteVolunteer } from '../../services/api';
import { Volunteer } from '../../types';

export const ManageVolunteers: React.FC = () => {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [newStatus, setNewStatus] = useState<any>('pending');
  const [feedback, setFeedback] = useState('');

  const fetchVolunteersList = async () => {
    setLoading(true);
    try {
      const data = await getVolunteers({
        status: statusFilter !== 'all' ? statusFilter : undefined,
        search: search ? search : undefined
      });
      setVolunteers(data);
    } catch (err) {
      console.error('Failed to load volunteers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteersList();
  }, [statusFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchVolunteersList();
  };

  const handleOpenReview = (vol: Volunteer) => {
    setSelectedVolunteer(vol);
    setNewStatus(vol.status);
    setAdminNotes(vol.admin_notes || '');
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVolunteer) return;

    try {
      await updateVolunteerStatus(selectedVolunteer.id!, {
        status: newStatus,
        admin_notes: adminNotes
      });
      setFeedback(`Volunteer status updated to ${newStatus}`);
      setSelectedVolunteer(null);
      fetchVolunteersList();
      setTimeout(() => setFeedback(''), 3000);
    } catch (err) {
      console.error('Failed to update volunteer:', err);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Delete this volunteer application?')) {
      try {
        await deleteVolunteer(id);
        fetchVolunteersList();
      } catch (err) {
        console.error('Failed to delete volunteer:', err);
      }
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Volunteer Applications</h1>
          <p className="text-xs text-slate-400 mt-1">
            Review applicant skills, motivation, availability, and change application status.
          </p>
        </div>
      </div>

      {feedback && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> {feedback}
        </div>
      )}

      {/* Filter Toolbar */}
      <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <form onSubmit={handleSearch} className="relative w-full sm:max-w-md">
          <input
            type="text"
            placeholder="Search by name, email, phone, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-teal-500 focus:outline-none"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-bold"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {['all', 'pending', 'reviewed', 'approved', 'archived'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                statusFilter === st
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Volunteers Table / Cards */}
      {loading ? (
        <div className="py-20 text-center text-slate-400">
          <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs">Loading volunteer records...</p>
        </div>
      ) : volunteers.length === 0 ? (
        <div className="py-20 text-center text-slate-500 bg-slate-950 rounded-3xl border border-slate-800 p-12">
          <HeartHandshake className="w-12 h-12 mx-auto text-slate-700 mb-3" />
          <h3 className="text-base font-bold text-slate-300">No applications in this view</h3>
        </div>
      ) : (
        <div className="space-y-4">
          {volunteers.map((vol) => (
            <div
              key={vol.id}
              className="bg-slate-950 rounded-2xl p-6 border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 hover:border-slate-700 transition"
            >
              <div className="flex items-start gap-4">
                {vol.photo_url ? (
                  <img
                    src={vol.photo_url}
                    alt={vol.full_name}
                    className="w-14 h-14 rounded-2xl object-cover border border-slate-700 shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-2xl bg-teal-950 text-teal-300 font-bold flex items-center justify-center text-base border border-teal-800 shrink-0">
                    {vol.full_name.slice(0, 2).toUpperCase()}
                  </div>
                )}

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white">{vol.full_name}</h3>
                    <span className="text-xs text-slate-500">(Age: {vol.age})</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        vol.status === 'pending'
                          ? 'bg-amber-500/20 text-amber-300'
                          : vol.status === 'approved'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {vol.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                    <span className="flex items-center gap-1 text-teal-400 font-semibold">
                      <Award className="w-3.5 h-3.5" /> {vol.volunteer_category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-slate-500" /> {vol.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-500" /> {vol.phone}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" /> {vol.city}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 pt-1 line-clamp-2 italic">
                    "{vol.motivation}"
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end lg:self-center">
                <button
                  onClick={() => handleOpenReview(vol)}
                  className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Review & Update
                </button>
                <button
                  onClick={() => handleDelete(vol.id!)}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                  title="Delete Application"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Review Modal */}
      {selectedVolunteer && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">Volunteer Review</h3>
                <p className="text-xs text-slate-400">{selectedVolunteer.full_name} • Applied {selectedVolunteer.created_at}</p>
              </div>
              <button
                onClick={() => setSelectedVolunteer(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <div><strong>Email:</strong> <span className="text-teal-400">{selectedVolunteer.email}</span></div>
                <div><strong>Phone:</strong> <span>{selectedVolunteer.phone}</span></div>
                <div><strong>Location:</strong> <span>{selectedVolunteer.city}</span></div>
                <div><strong>Age:</strong> <span>{selectedVolunteer.age}</span></div>
                <div><strong>Education:</strong> <span>{selectedVolunteer.education || 'N/A'}</span></div>
                <div><strong>Occupation:</strong> <span>{selectedVolunteer.occupation || 'N/A'}</span></div>
                <div><strong>Availability:</strong> <span>{selectedVolunteer.availability}</span></div>
                <div><strong>Category:</strong> <span className="text-teal-400 font-bold">{selectedVolunteer.volunteer_category}</span></div>
              </div>

              <div>
                <strong className="text-white block mb-1">Skills & Talents:</strong>
                <p className="p-3 rounded-xl bg-slate-950 border border-slate-800">{selectedVolunteer.skills || 'None provided'}</p>
              </div>

              <div>
                <strong className="text-white block mb-1">Motivation / Why they want to volunteer:</strong>
                <p className="p-3 rounded-xl bg-slate-950 border border-slate-800 italic">{selectedVolunteer.motivation}</p>
              </div>

              {selectedVolunteer.previous_experience && (
                <div>
                  <strong className="text-white block mb-1">Previous Experience:</strong>
                  <p className="p-3 rounded-xl bg-slate-950 border border-slate-800">{selectedVolunteer.previous_experience}</p>
                </div>
              )}

              <form onSubmit={handleUpdateStatus} className="space-y-4 pt-4 border-t border-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white mb-1">Application Status</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-bold"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewed">Reviewed / Contacted</option>
                      <option value="approved">Approved & Onboarded</option>
                      <option value="archived">Archived / Rejected</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white mb-1">Admin Internal Notes</label>
                    <input
                      type="text"
                      value={adminNotes}
                      onChange={(e) => setAdminNotes(e.target.value)}
                      placeholder="e.g. Orientation scheduled for Saturday"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedVolunteer(null)}
                    className="px-5 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" /> Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
