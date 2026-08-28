import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Upload, Users, CheckCircle2, ShieldCheck, Award, HeartHandshake } from 'lucide-react';
import { getTeamMembers, createTeamMember, updateTeamMember, deleteTeamMember, uploadFile } from '../../services/api';
import { TeamMember } from '../../types';

export const ManageTeam: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [activeTab, setActiveTab] = useState('All');
  const [editingMember, setEditingMember] = useState<Partial<TeamMember> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  const fetchMembers = async () => {
    try {
      const data = await getTeamMembers();
      setMembers(data);
    } catch (err) {
      console.error('Failed to load team:', err);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      try {
        const url = await uploadFile(e.target.files[0]);
        setEditingMember((prev) => ({ ...prev, photo_url: url }));
      } catch (err) {
        console.error('File upload failed:', err);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember?.name || !editingMember?.position) return;

    setLoading(true);
    try {
      if (isNew) {
        await createTeamMember(editingMember);
        setFeedback('Team member added successfully!');
      } else {
        await updateTeamMember(editingMember.id!, editingMember);
        setFeedback('Team member updated successfully!');
      }
      setEditingMember(null);
      setIsNew(false);
      fetchMembers();
      setTimeout(() => setFeedback(''), 3000);
    } catch (err) {
      console.error('Failed to save member:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to remove this member?')) {
      try {
        await deleteTeamMember(id);
        fetchMembers();
      } catch (err) {
        console.error('Failed to delete member:', err);
      }
    }
  };

  const filteredMembers =
    activeTab === 'All'
      ? members
      : members.filter((m) => m.category?.toLowerCase() === activeTab.toLowerCase());

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Manage Members & Team</h1>
          <p className="text-xs text-slate-400 mt-1">
            Organize members across 3 divisions: Core Members, Executive Members, and Volunteers.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingMember({
              name: '',
              position: '',
              category: 'Core Members',
              photo_url: '',
              bio: '',
              responsibilities: '',
              skills: '',
              social_linkedin: '',
              social_twitter: '',
              order_index: members.length + 1
            });
            setIsNew(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-md self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add New Member
        </button>
      </div>

      {feedback && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {feedback}
        </div>
      )}

      {/* 3 Categories Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-2 rounded-2xl border border-slate-800">
        {['All', 'Core Members', 'Executive Members', 'Volunteers'].map((tab) => {
          const count =
            tab === 'All'
              ? members.length
              : members.filter((m) => m.category?.toLowerCase() === tab.toLowerCase()).length;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeTab === tab
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <span>{tab}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] ${
                  activeTab === tab ? 'bg-teal-800 text-teal-200' : 'bg-slate-900 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Edit / Create Modal or Form */}
      {editingMember && (
        <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-white">
              {isNew ? 'Add New Team Member' : `Edit: ${editingMember.name}`}
            </h3>
            <button
              onClick={() => {
                setEditingMember(null);
                setIsNew(false);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={editingMember.name || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Position / Role *</label>
                <input
                  type="text"
                  required
                  value={editingMember.position || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, position: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Category (3 Divisions) *</label>
                <select
                  value={editingMember.category || 'Core Members'}
                  onChange={(e) => setEditingMember({ ...editingMember, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm font-semibold"
                >
                  <option value="Core Members">1. Core Members</option>
                  <option value="Executive Members">2. Executive Members</option>
                  <option value="Volunteers">3. Volunteers</option>
                </select>
              </div>
            </div>

            {/* Photo URL & Upload */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Photo URL or Upload</label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={editingMember.photo_url || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, photo_url: e.target.value })}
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

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Bio / Summary</label>
              <textarea
                rows={2}
                value={editingMember.bio || ''}
                onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Key Responsibilities</label>
                <input
                  type="text"
                  value={editingMember.responsibilities || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, responsibilities: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Skills & Experience</label>
                <input
                  type="text"
                  value={editingMember.skills || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, skills: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={editingMember.social_linkedin || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, social_linkedin: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Twitter / X URL</label>
                <input
                  type="text"
                  value={editingMember.social_twitter || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, social_twitter: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Order Index (Sort)</label>
                <input
                  type="number"
                  value={editingMember.order_index ?? 1}
                  onChange={(e) => setEditingMember({ ...editingMember, order_index: parseInt(e.target.value) || 1 })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Member
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Members Grid / List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="bg-slate-950 rounded-2xl p-5 border border-slate-800 flex items-center justify-between gap-4 hover:border-slate-700 transition"
          >
            <div className="flex items-center gap-3 truncate">
              <img
                src={member.photo_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                alt={member.name}
                className="w-12 h-12 rounded-full object-cover border border-slate-700 shrink-0"
              />
              <div className="truncate">
                <h4 className="text-sm font-bold text-white truncate">{member.name}</h4>
                <p className="text-xs text-teal-400 truncate">{member.position}</p>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block mt-1 ${
                    member.category?.toLowerCase().includes('core')
                      ? 'bg-teal-500/20 text-teal-300'
                      : member.category?.toLowerCase().includes('exec')
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {member.category}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => {
                  setEditingMember(member);
                  setIsNew(false);
                }}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-teal-400"
                title="Edit Member"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(member.id!)}
                className="p-2 rounded-lg bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                title="Delete Member"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
