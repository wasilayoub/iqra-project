import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, Building, Globe, Mail, Phone, MapPin, Heart, Upload, MessageSquare } from 'lucide-react';
import { useOrg } from '../../context/OrgContext';
import { updateOrgSettings, uploadFile } from '../../services/api';
import { OrgSettings } from '../../types';

export const ManageSettings: React.FC = () => {
  const { settings, refreshSettings } = useOrg();
  const [formData, setFormData] = useState<Partial<OrgSettings>>({});
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      setErrorMsg('');
      try {
        const url = await uploadFile(e.target.files[0]);
        setFormData((prev) => ({ ...prev, whatsapp_qr_url: url }));
      } catch (err) {
        console.error('QR code upload failed:', err);
        setErrorMsg('Failed to upload QR code. Please check server connection.');
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      await updateOrgSettings(formData);
      await refreshSettings();
      setSuccess(true);
      document.getElementById('admin-main-scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error || 'Failed to update settings.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Organisation & About Settings</h1>
          <p className="text-xs text-slate-400 mt-1">
            Update organization branding, contact info, bank details, mission, vision, and core statements.
          </p>
        </div>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> Settings saved successfully! Public pages are updated immediately.
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8 bg-slate-950 p-8 rounded-3xl border border-slate-800">
        {/* Basic Branding */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-teal-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
            <Building className="w-4 h-4" /> 1. General Profile & Taglines
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Organisation Name *
              </label>
              <input
                type="text"
                required
                value={formData.org_name || ''}
                onChange={(e) => setFormData({ ...formData, org_name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Tagline *
              </label>
              <input
                type="text"
                required
                value={formData.tagline || ''}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Short Introduction (Shown in Hero & Footer)
            </label>
            <textarea
              rows={2}
              value={formData.short_intro || ''}
              onChange={(e) => setFormData({ ...formData, short_intro: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Contact Info & Channels */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-sm font-bold text-teal-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
            <Mail className="w-4 h-4" /> 2. Official Contact & Social Media
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Official Email
              </label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Official Phone / Hotline
              </label>
              <input
                type="text"
                value={formData.phone || ''}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Office Hours
              </label>
              <input
                type="text"
                value={formData.office_hours || ''}
                onChange={(e) => setFormData({ ...formData, office_hours: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">City</label>
              <input
                type="text"
                value={formData.city || ''}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">State / Province</label>
              <input
                type="text"
                value={formData.state || ''}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Country</label>
              <input
                type="text"
                value={formData.country || ''}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Physical Address</label>
            <input
              type="text"
              value={formData.address || ''}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Google Maps Embed URL</label>
            <p className="text-[10px] text-slate-400 mb-2">
              Go to Google Maps, search your location, click "Share" &gt; "Embed a map", and copy the `src="..."` URL here.
            </p>
            <input
              type="text"
              value={formData.map_embed_url || ''}
              onChange={(e) => setFormData({ ...formData, map_embed_url: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              placeholder="https://maps.google.com/maps?..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Instagram URL</label>
              <input
                type="text"
                value={formData.instagram_url || ''}
                onChange={(e) => setFormData({ ...formData, instagram_url: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Facebook URL</label>
              <input
                type="text"
                value={formData.facebook_url || ''}
                onChange={(e) => setFormData({ ...formData, facebook_url: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">LinkedIn URL</label>
              <input
                type="text"
                value={formData.linkedin_url || ''}
                onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">YouTube URL</label>
              <input
                type="text"
                value={formData.youtube_url || ''}
                onChange={(e) => setFormData({ ...formData, youtube_url: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
          </div>
        </div>

        {/* Banking & Support Copy */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-sm font-bold text-teal-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
            <Heart className="w-4 h-4" /> 3. Official Bank Wire & Donation Copy
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Official Bank Details (Shown on Donate Page)
            </label>
            <textarea
              rows={4}
              value={formData.bank_details || ''}
              onChange={(e) => setFormData({ ...formData, bank_details: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Tax Exemption Status Note
            </label>
            <input
              type="text"
              value={formData.tax_exemption_note || ''}
              onChange={(e) => setFormData({ ...formData, tax_exemption_note: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
          </div>
        </div>

        {/* About Statements: Mission, Vision, Origin */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-sm font-bold text-teal-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
            <Globe className="w-4 h-4" /> 4. Mission, Vision & About Statements
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Our Mission</label>
              <textarea
                rows={3}
                value={formData.about_mission || ''}
                onChange={(e) => setFormData({ ...formData, about_mission: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Our Vision</label>
              <textarea
                rows={3}
                value={formData.about_vision || ''}
                onChange={(e) => setFormData({ ...formData, about_vision: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Who We Are (Long Description)</label>
            <textarea
              rows={3}
              value={formData.about_who_we_are || ''}
              onChange={(e) => setFormData({ ...formData, about_who_we_are: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Our Detailed Origin Story</label>
            <textarea
              rows={4}
              value={formData.about_story || ''}
              onChange={(e) => setFormData({ ...formData, about_story: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
            />
          </div>
        </div>

        {/* WhatsApp Volunteer Group Settings */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-sm font-bold text-teal-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" /> 5. WhatsApp Volunteer Group Settings
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">WhatsApp QR Code Image (For Volunteers to Join)</label>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="text"
                value={formData.whatsapp_qr_url || ''}
                onChange={(e) => setFormData({ ...formData, whatsapp_qr_url: e.target.value })}
                placeholder="Or paste an image URL directly: https://..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:border-teal-500 focus:outline-none"
              />
              <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 shrink-0">
                <Upload className="w-4 h-4 text-teal-400" />
                <span>{uploading ? 'Uploading...' : 'Upload QR Code'}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
            {formData.whatsapp_qr_url && (
              <div className="mt-3 flex items-center gap-3">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-teal-500/50 bg-slate-900 shadow-md p-1 bg-white">
                  <img
                    src={formData.whatsapp_qr_url}
                    alt="WhatsApp QR Code Preview"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-slate-300 font-bold block">QR Code Preview</span>
                  <p className="text-[10px] text-slate-500">Ensure the uploaded image is clear so volunteers can scan it easily.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-sm shadow-lg flex items-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{loading ? 'Saving Settings...' : 'Save All Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
