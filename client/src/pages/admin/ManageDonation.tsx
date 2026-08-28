import React, { useState, useEffect } from 'react';
import { useOrg } from '../../context/OrgContext';
import { Save, AlertCircle, Link as LinkIcon, QrCode, CreditCard, ExternalLink } from 'lucide-react';
import api from '../../services/api';

export const ManageDonation: React.FC = () => {
  const { settings, refetch } = useOrg();
  const [formData, setFormData] = useState({
    ngo_upi_id: '',
    google_form_url: '',
    ngo_qr_code_url: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [qrFile, setQrFile] = useState<File | null>(null);
  const [qrPreview, setQrPreview] = useState<string | null>(null);

  useEffect(() => {
    if (settings) {
      setFormData({
        ngo_upi_id: settings.ngo_upi_id || '',
        google_form_url: settings.google_form_url || '',
        ngo_qr_code_url: settings.ngo_qr_code_url || ''
      });
      setQrPreview(settings.ngo_qr_code_url || null);
    }
  }, [settings]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setQrFile(file);
      setQrPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      let finalQrUrl = formData.ngo_qr_code_url;

      if (qrFile) {
        const uploadData = new FormData();
        uploadData.append('file', qrFile);
        const uploadRes = await api.post('/upload', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        finalQrUrl = uploadRes.data.url;
      }

      await api.put('/settings', {
        ...settings,
        ...formData,
        ngo_qr_code_url: finalQrUrl
      });
      
      await refetch();
      setQrFile(null);
      setSuccess('Donation settings saved successfully');
      setError(''); // Ensure error is cleared
      document.getElementById('admin-main-scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setSuccess(''); // Ensure success is cleared
      setError(err.response?.data?.error || 'Failed to save donation settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-emerald-400" />
          Donation & Payment Settings
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage your official UPI ID, QR code, and donation reporting form.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-center gap-3 text-red-400">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {success && (
        <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/50 rounded-xl flex items-center gap-3 text-emerald-400">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">{success}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="space-y-4">
          
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              Official UPI ID
            </label>
            <input
              type="text"
              value={formData.ngo_upi_id}
              onChange={(e) => setFormData({ ...formData, ngo_upi_id: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500"
              placeholder="e.g. zariyafoundation@upi"
            />
            <p className="text-xs text-slate-500 mt-1">
              This is the exact UPI ID users will be instructed to pay to.
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5 flex items-center gap-2">
              <LinkIcon className="w-4 h-4 text-emerald-400" />
              Google Form URL (Donation Reporting)
            </label>
            <input
              type="url"
              value={formData.google_form_url}
              onChange={(e) => setFormData({ ...formData, google_form_url: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500"
              placeholder="https://forms.gle/..."
            />
            <p className="text-xs text-slate-500 mt-1">
              The link donors click after making a payment to submit their details.
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5 flex items-center gap-2">
              <QrCode className="w-4 h-4 text-emerald-400" />
              UPI QR Code Image
            </label>
            <div className="flex items-start gap-6">
              <div className="flex-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-emerald-500/10 file:text-emerald-400 hover:file:bg-emerald-500/20"
                />
                <p className="text-xs text-slate-500 mt-2">
                  Upload a clear image of your official UPI QR code. The app will automatically crop/scale it to fit nicely.
                </p>
              </div>
              
              {qrPreview && (
                <div className="w-32 h-32 rounded-xl border-2 border-slate-800 bg-white p-2 flex items-center justify-center shrink-0">
                  <img
                    src={qrPreview}
                    alt="UPI QR Code Preview"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              )}
            </div>
          </div>

        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            Save Donation Settings
          </button>
        </div>
      </form>
    </div>
  );
};
