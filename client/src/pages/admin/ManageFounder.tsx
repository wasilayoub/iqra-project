import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, Upload, UserCheck, Plus, Trash2, Edit3, Sparkles, Phone } from 'lucide-react';
import { InstagramIcon } from '../../components/SocialIcons';
import { getFounders, updateFounder, createFounder, deleteFounder, uploadFile } from '../../services/api';
import { FounderProfile } from '../../types';

export const ManageFounder: React.FC = () => {
  const [founders, setFounders] = useState<FounderProfile[]>([]);
  const [selectedFounderId, setSelectedFounderId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Partial<FounderProfile>>({});
  const [isCreating, setIsCreating] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchFoundersList = async () => {
    try {
      const data = await getFounders();
      setFounders(data);
      if (data.length > 0 && !selectedFounderId) {
        setSelectedFounderId(data[0].id || null);
        setFormData(data[0]);
      } else if (selectedFounderId) {
        const match = data.find((f) => f.id === selectedFounderId);
        if (match) setFormData(match);
      }
    } catch (err) {
      console.error('Failed to load founders:', err);
    }
  };

  useEffect(() => {
    fetchFoundersList();
  }, []);

  const handleSelectFounder = (f: FounderProfile) => {
    setSelectedFounderId(f.id || null);
    setFormData(f);
    setIsCreating(false);
    setErrorMsg('');
    setSuccess(false);
  };

  const handleStartCreate = () => {
    setIsCreating(true);
    setSelectedFounderId(null);
    setFormData({
      name: '',
      designation: '',
      photo_url: '',
      phone: '',
      instagram_url: '',
      bio: '',
      education: '',
      experience: '',
      founding_story: '',
      vision: '',
      message_to_youth: '',
      quote: '',
      order_index: (founders.length + 1)
    });
    setErrorMsg('');
    setSuccess(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      setErrorMsg('');
      try {
        const url = await uploadFile(e.target.files[0]);
        setFormData((prev) => ({ ...prev, photo_url: url }));
      } catch (err) {
        console.error('Photo upload failed:', err);
        setErrorMsg('Failed to upload photo. Please check server connection.');
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccess(false);

    try {
      if (isCreating) {
        const created = await createFounder(formData as FounderProfile);
        setIsCreating(false);
        setSelectedFounderId(created.id || null);
        setFormData(created);
        setSuccess(true);
      } else if (selectedFounderId) {
        const updated = await updateFounder(selectedFounderId, formData as FounderProfile);
        setFormData(updated);
        setSuccess(true);
      }
      await fetchFoundersList();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error || 'Failed to update founder profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this founder profile?')) {
      try {
        await deleteFounder(id);
        await fetchFoundersList();
      } catch (err: any) {
        setErrorMsg('Failed to delete founder profile.');
      }
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Founders Profiles & Vision</h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage the 3 founders' personal profiles, credentials, quotes, phone numbers, Instagram links, and origin stories.
          </p>
        </div>
        <button
          onClick={handleStartCreate}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-md self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Founder
        </button>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> Founder profile saved successfully!
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold">
          {errorMsg}
        </div>
      )}

      {/* 3 Founders Selector Pills / Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {founders.map((f, idx) => {
          const isSelected = !isCreating && f.id === selectedFounderId;
          return (
            <div
              key={f.id || idx}
              onClick={() => handleSelectFounder(f)}
              className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between gap-3 ${
                isSelected
                  ? 'bg-slate-900 border-teal-500 shadow-lg ring-1 ring-teal-500/50'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3 truncate">
                <img
                  src={f.photo_url || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'}
                  alt={f.name}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-700 shrink-0"
                />
                <div className="truncate">
                  <span className="text-[10px] font-extrabold text-teal-400 uppercase">
                    Founder #{idx + 1}
                  </span>
                  <h4 className="text-sm font-bold text-white truncate">{f.name}</h4>
                  <p className="text-xs text-slate-400 truncate">{f.designation}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    {f.phone && (
                      <p className="text-[10px] text-teal-400/80 font-mono flex items-center gap-0.5 truncate">
                        <Phone className="w-2.5 h-2.5 shrink-0" /> {f.phone}
                      </p>
                    )}
                    {f.instagram_url && (
                      <p className="text-[10px] text-pink-400/80 flex items-center gap-0.5 truncate">
                        <InstagramIcon className="w-2.5 h-2.5 shrink-0" /> IG
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {founders.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(f.id!);
                  }}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition shrink-0"
                  title="Delete founder"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Founder Form */}
      <form onSubmit={handleSubmit} className="space-y-6 bg-slate-950 p-8 rounded-3xl border border-slate-800">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-teal-400" />
            <span>{isCreating ? 'Add New Founder' : `Editing: ${formData.name || 'Founder'}`}</span>
          </h3>
          <span className="text-xs text-slate-500 font-semibold">
            Order Index: {formData.order_index ?? 1}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-300 mb-1">Founder Full Name *</label>
            <input
              type="text"
              required
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Order Index (Sort Order)</label>
            <input
              type="number"
              value={formData.order_index ?? 1}
              onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) || 1 })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Designation / Executive Title *</label>
          <input
            type="text"
            required
            value={formData.designation || ''}
            onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
          />
        </div>

        {/* Contact Information (Phone & Instagram) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Official Phone Number / Direct Line</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-teal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                value={formData.phone || ''}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. +91 98765 43210"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Instagram Profile URL</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-pink-400">
                <InstagramIcon className="w-4 h-4" />
              </span>
              <input
                type="url"
                value={formData.instagram_url || ''}
                onChange={(e) => setFormData({ ...formData, instagram_url: e.target.value })}
                placeholder="https://instagram.com/username"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
          </div>
        </div>

        {/* Photo URL / Upload */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Photograph URL or Upload</label>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="text"
              value={formData.photo_url || ''}
              onChange={(e) => setFormData({ ...formData, photo_url: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
            <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 shrink-0">
              <Upload className="w-4 h-4 text-teal-400" />
              <span>{uploading ? 'Uploading...' : 'Upload File'}</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
          {formData.photo_url && (
            <div className="mt-3 flex items-center gap-3">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-teal-500/50 bg-slate-900 shadow-md">
                <img
                  src={formData.photo_url}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <span className="text-xs text-slate-400 font-medium">Image uploaded & loaded successfully</span>
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Featured Quote</label>
          <textarea
            rows={2}
            value={formData.quote || ''}
            onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Biography</label>
          <textarea
            rows={4}
            value={formData.bio || ''}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Education & Degrees</label>
            <textarea
              rows={3}
              value={formData.education || ''}
              onChange={(e) => setFormData({ ...formData, education: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Professional Experience</label>
            <textarea
              rows={3}
              value={formData.experience || ''}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Reason for Founding (Origin Story)</label>
            <textarea
              rows={3}
              value={formData.founding_story || ''}
              onChange={(e) => setFormData({ ...formData, founding_story: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Strategic Foundation Vision</label>
            <textarea
              rows={3}
              value={formData.vision || ''}
              onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Personal Message to the Youth</label>
          <textarea
            rows={3}
            value={formData.message_to_youth || ''}
            onChange={(e) => setFormData({ ...formData, message_to_youth: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow-xl shadow-teal-600/20 flex items-center justify-center gap-2 transition disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? 'Saving Profile...' : isCreating ? 'Create Founder Profile' : 'Save Changes'}</span>
        </button>
      </form>
    </div>
  );
};
