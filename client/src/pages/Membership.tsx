import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Star,
  Users,
  Award,
  Upload,
  ArrowRight
} from 'lucide-react';
import { submitMembershipApplication, uploadFile } from '../services/api';
import { SectionHeading } from '../components/SectionHeading';

export const Membership: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    date_of_birth: '2000-01-01',
    email: '',
    phone: '',
    location: '',
    education: '',
    occupation: '',
    skills: '',
    interests: '',
    membership_type: 'Youth Member (16-25)',
    photo_url: '',
    message: '',
    consent: false
  });

  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const membershipTiers = [
    {
      title: 'Youth Member (16-25)',
      badge: 'Most Popular',
      price: 'Free / Grassroots',
      description: 'For active students and emerging youth looking for career mentorship, hackathons, and community leadership roles.',
      perks: [
        'Access to all technical and leadership bootcamps',
        'Direct 1-on-1 mentorship pairings',
        'Official membership card and voting rights in youth AGM',
        'Free entry to annual youth summits'
      ]
    },
    {
      title: 'Professional Member',
      badge: 'For Mentors & Specialists',
      price: 'Community Supporter',
      description: 'For working professionals, doctors, engineers, and educators who want to advise and mentor emerging youth.',
      perks: [
        'Mentorship facilitator opportunities',
        'Speaking slots at panel forums',
        'Quarterly policy and community impact roundtable access',
        'Verified advisory member listing'
      ]
    },
    {
      title: 'Lifetime Patron / Partner',
      badge: 'Honorary Supporter',
      price: 'Philanthropic Tier',
      description: 'For community pillars, business founders, and philanthropists investing long-term in foundation hubs.',
      perks: [
        'Named recognition in community innovation pods',
        'VIP seating at annual gala & conferences',
        'Direct briefings from the Executive Board',
        'Audited annual stewardship reports'
      ]
    }
  ];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      try {
        const url = await uploadFile(e.target.files[0]);
        setFormData((prev) => ({ ...prev, photo_url: url }));
      } catch (err) {
        console.error('Photo upload failed:', err);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      setErrorMsg('You must agree to the membership code of conduct and consent.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    try {
      await submitMembershipApplication(formData);
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error || 'Failed to submit membership application.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Header */}
      <section className="bg-slate-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Users className="w-4 h-4 text-amber-400" />
            <span>Join Our Global Network</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Foundation Membership
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Become an official member of ZARIYA (The Unseen Hands) and gain access to dedicated mentorship, leadership tracks, and community voting rights.
          </p>
        </div>
      </section>

      {/* Membership Tiers Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Membership Categories"
          title="Choose Your Level of Engagement"
          subtitle="Whether you are an aspiring student or an experienced executive mentor, we have a place for you."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {membershipTiers.map((tier, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                idx === 0
                  ? 'bg-gradient-to-b from-teal-900 to-slate-900 text-white border-2 border-teal-500 shadow-2xl scale-105 z-10'
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm hover:shadow-xl'
              }`}
            >
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${
                    idx === 0 ? 'bg-teal-500/30 text-teal-300' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {tier.badge}
                </span>

                <h3 className="text-2xl font-extrabold">{tier.title}</h3>
                <p
                  className={`text-sm mt-1 font-bold ${
                    idx === 0 ? 'text-amber-300' : 'text-teal-700'
                  }`}
                >
                  {tier.price}
                </p>

                <p
                  className={`text-xs mt-3 leading-relaxed ${
                    idx === 0 ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {tier.description}
                </p>

                <div className="mt-6 pt-6 border-t border-slate-100/20 space-y-2.5">
                  {tier.perks.map((perk, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2 text-xs">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          idx === 0 ? 'text-teal-400' : 'text-teal-600'
                        }`}
                      />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4">
                <button
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, membership_type: tier.title }));
                    document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full py-3 rounded-xl font-bold text-xs transition text-center block ${
                    idx === 0
                      ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg'
                      : 'bg-teal-700 hover:bg-teal-800 text-white'
                  }`}
                >
                  Apply For {tier.title}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Membership Application Form */}
      <section id="application-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl">
          {success ? (
            <div className="text-center py-12 space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">
                Membership Application Submitted!
              </h2>
              <p className="text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
                Thank you! Your application for <strong>{formData.membership_type}</strong> has been received. Our membership committee will review your profile and send your welcome onboarding package.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => setSuccess(false)}
                  className="px-8 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-md"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Membership Application Form
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Complete the application below to become an active accredited member.
                </p>
              </div>

              {errorMsg && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Membership Category *
                  </label>
                  <select
                    value={formData.membership_type}
                    onChange={(e) => setFormData({ ...formData, membership_type: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm bg-white font-semibold text-teal-800"
                  >
                    <option value="Youth Member (16-25)">Youth Member (16-25)</option>
                    <option value="Professional Member">Professional Member</option>
                    <option value="Lifetime Patron / Partner">Lifetime Patron / Partner</option>
                    <option value="Student Affiliate">Student Affiliate</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="e.g. Liam Anderson"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date_of_birth}
                    onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="liam@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+44 7700 900..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Location / City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="London, UK"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Education Level
                  </label>
                  <input
                    type="text"
                    value={formData.education}
                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                    placeholder="e.g. Master's / Bachelor's"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Occupation
                  </label>
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                    placeholder="e.g. Project Lead / Student"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Areas of Interest & Passions
                  </label>
                  <input
                    type="text"
                    value={formData.interests}
                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                    placeholder="e.g. Climate Action, Coding, Youth Leadership"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Skills You Wish to Share / Develop
                  </label>
                  <input
                    type="text"
                    value={formData.skills}
                    onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                    placeholder="e.g. Public Speaking, Python, Design"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Personal Statement / Note to Admissions
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share a brief note about why you would like to be part of our foundation..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                />
              </div>

              {/* Upload Photo */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Upload Membership ID Photograph (Optional)
                </label>
                <div className="flex items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">
                    <Upload className="w-4 h-4 text-teal-700" />
                    <span>{uploading ? 'Uploading...' : 'Choose Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {formData.photo_url && (
                    <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Photo attached
                    </span>
                  )}
                </div>
              </div>

              {/* Consent Checkbox */}
              <div>
                <label className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-0.5 rounded text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I agree to abide by the ZARIYA Foundation Member Code of Conduct, respect community integrity, and consent to official membership communications.
                  </span>
                </label>
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-base shadow-xl transition transform hover:-translate-y-0.5 disabled:opacity-50"
                >
                  {loading ? 'Submitting Application...' : 'Submit Membership Application'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
