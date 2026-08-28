import React, { useState } from 'react';
import {
  HeartHandshake,
  CheckCircle2,
  Sparkles,
  Award,
  Users,
  ShieldCheck,
  Calendar,
  Upload,
  Lock,
  Mail,
  Phone,
  MapPin,
  HelpCircle,
  Copy,
  Check,
  ChevronDown,
  MessageCircle
} from 'lucide-react';
import { submitVolunteerApplication, uploadFile } from '../services/api';
import { useOrg } from '../context/OrgContext';

export const Volunteer: React.FC = () => {
  const { settings } = useOrg();
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    city: '',
    age: 20,
    education: '',
    occupation: '',
    skills: '',
    areas_of_interest: [] as string[],
    availability: 'Weekends (Saturday & Sunday)',
    previous_experience: '',
    motivation: '',
    volunteer_category: 'Event Volunteer',
    photo_url: '',
    consent: false
  });

  const [activeStep, setActiveStep] = useState<1 | 2>(1);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedContact, setCopiedContact] = useState(false);

  const categories = [
    'Event Volunteer',
    'Teaching Volunteer',
    'Social Media Volunteer',
    'Graphic Design Volunteer',
    'Photography/Videography',
    'Fundraising & Outreach',
    'Youth Technology/IT',
    'Community Welfare & Logistics'
  ];

  const interestOptions = [
    'Education & Mentoring',
    'Climate & Tree Planting',
    'Community Food & Welfare',
    'Youth Technology & Coding',
    'Public Speaking & Workshops',
    'Creative Arts & Media',
    'Logistics & Event Operations'
  ];

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => {
      const exists = prev.areas_of_interest.includes(interest);
      if (exists) {
        return { ...prev, areas_of_interest: prev.areas_of_interest.filter((i) => i !== interest) };
      } else {
        return { ...prev, areas_of_interest: [...prev.areas_of_interest, interest] };
      }
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      try {
        const url = await uploadFile(e.target.files[0]);
        setFormData((prev) => ({ ...prev, photo_url: url }));
      } catch (err) {
        console.error('File upload failed:', err);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleCopyCoordinator = () => {
    const contactText = `ZARIYA Volunteer Coordinator\nEmail: ${settings?.email || 'volunteer@zariya.org'}\nPhone: ${settings?.phone || '+91 98765 43210'}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(contactText);
      setCopiedContact(true);
      setTimeout(() => setCopiedContact(false), 2500);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      setErrorMsg('You must agree to the volunteer consent statement.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    try {
      await submitVolunteerApplication(formData);
      setSuccess(true);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error || 'Failed to submit application. Please check all required fields.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Header */}
      <section className="bg-slate-950 text-white py-20 text-center relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -top-24 left-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-500/30">
            <HeartHandshake className="w-4 h-4 text-emerald-400" />
            <span>Join Our Grassroots Movement</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Become a Volunteer & Drive Change
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Channel your passion, talents, and energy to empower underprivileged youth, plant urban micro-forests, and build stronger communities.
          </p>
        </div>
      </section>

      {/* Main 2-Column Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Why Volunteer, Impact Grid, and Orientation Info */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Youth-Led Grassroots Impact
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
                Why Volunteer with ZARIYA?
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Volunteering with ZARIYA is not about sitting on the sidelines. You are handed real ownership—whether teaching robotics to school students, organizing city-wide tree plantations, or directing creative campaigns.
              </p>
            </div>

            {/* Symmetrical 4-Card Impact Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2 hover:shadow-md transition">
                <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">Real Leadership Roles</h4>
                <p className="text-xs text-slate-500 leading-relaxed">Lead field projects, manage teams of volunteers, and design impactful community workshops.</p>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2 hover:shadow-md transition">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">Open to Ages 14 & Above</h4>
                <p className="text-xs text-slate-500 leading-relaxed">High schoolers, university students, working professionals, and seniors are all welcomed.</p>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2 hover:shadow-md transition">
                <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">Official Certificate & Ref</h4>
                <p className="text-xs text-slate-500 leading-relaxed">Verified volunteer service certificates, formal LinkedIn recommendations, and executive badges.</p>
              </div>

              <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-200 shadow-sm space-y-2 hover:shadow-md transition">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5 text-emerald-700" />
                </div>
                <h4 className="text-sm font-bold text-emerald-950">Safe & Supervised</h4>
                <p className="text-xs text-emerald-900 leading-relaxed">
                  Strict safety protocols, official ID badges, and seasoned team coordinators on every field assignment.
                </p>
              </div>
            </div>

            <div className="bg-emerald-950/5 border border-emerald-500/20 text-slate-900 rounded-3xl p-8 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                  <MessageCircle className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 leading-tight">Join Our Volunteer WhatsApp Group</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Scan to join the official volunteer WhatsApp community instantly.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6 bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-emerald-500/10">
                {/* QR Code Container */}
                <div className="w-36 h-36 bg-white rounded-2xl p-2 border border-slate-200 flex-shrink-0 flex items-center justify-center shadow-inner relative overflow-hidden group">
                  <img
                    src={settings?.whatsapp_qr_url || 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://chat.whatsapp.com/mock-invite-link'}
                    alt="WhatsApp Group QR Code"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-emerald-950/5 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <span className="bg-emerald-900 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">Scan to Join</span>
                  </div>
                </div>

                <div className="space-y-4 flex-grow text-center sm:text-left">
                  <div className="space-y-1">
                    <h4 className="text-sm font-extrabold text-slate-800">Scan or Click to Connect</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Scan the QR code with your phone camera, or click the button below to join our group.
                    </p>
                  </div>
                  <a
                    href="https://chat.whatsapp.com/mock-invite-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 text-white" />
                    <span>Join WhatsApp Group</span>
                  </a>
                </div>
              </div>
            </div>
            {/* Official Onboarding & Helpline Card (Matching Donate's Bank details dark card) */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <Calendar className="w-5 h-5" />
                  <span>Volunteer Onboarding & Orientation Helpline</span>
                </div>
                <button
                  onClick={handleCopyCoordinator}
                  className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 transition"
                >
                  {copiedContact ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedContact ? 'Copied' : 'Copy Helpline'}</span>
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 whitespace-pre-line leading-relaxed">
                {`Volunteer Coordination Desk: ZARIYA HQ\nEmail: ${settings?.email || 'volunteer@zariya.org'}\nPhone / WhatsApp: ${settings?.phone || '+91 98765 43210'}\nResponse Time: Within 24-48 hours of form submission\nOrientation: Virtual Onboarding Session every Saturday`}
              </div>

              <p className="text-[11px] text-slate-400 italic">
                * Note: Upon application approval, our coordinator will add you to the official ZARIYA Volunteer WhatsApp Community & schedule your welcome call.
              </p>
            </div>

            {/* WhatsApp Community QR Code Card */}

          </div>

          {/* Right Column: Volunteer Application Sticky Widget */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-2xl space-y-6 sticky top-28">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <span>Volunteer Registration</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in your details below. Join over 250+ youth changemakers across India.
                </p>
              </div>

              {success ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-xl font-bold text-emerald-950">Application Received!</h4>
                  <p className="text-xs text-emerald-900 leading-relaxed">
                    Thank you, <strong>{formData.full_name || 'Supporter'}</strong>! We have received your application for <strong>{formData.volunteer_category}</strong>. Our volunteer lead will contact you at <strong>{formData.email}</strong> within 48 hours.
                  </p>

                  {/* WhatsApp Quick Join inside Success Screen */}
                  <div className="p-4 rounded-2xl bg-white border border-emerald-200 text-left space-y-3">
                    <div className="flex items-center gap-2 text-emerald-950 font-bold text-xs">
                      <MessageCircle className="w-4 h-4 text-emerald-600" />
                      <span>Join Volunteer WhatsApp Group Now</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-normal">
                      Skip the wait! Join the official volunteer WhatsApp group immediately to connect with other changemakers.
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-white border border-slate-200 rounded-lg p-1 shrink-0 flex items-center justify-center">
                        <img
                          src={settings?.whatsapp_qr_url || 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://chat.whatsapp.com/mock-invite-link'}
                          alt="WhatsApp Group QR Code"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <a
                          href="https://chat.whatsapp.com/mock-invite-link"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition shadow-sm"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-white" />
                          <span>Join Group Link</span>
                        </a>
                        <span className="block text-[9px] text-slate-400 mt-1">Or scan the QR code</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSuccess(false);
                      setFormData({
                        full_name: '',
                        email: '',
                        phone: '',
                        city: '',
                        age: 20,
                        education: '',
                        occupation: '',
                        skills: '',
                        areas_of_interest: [],
                        availability: 'Weekends (Saturday & Sunday)',
                        previous_experience: '',
                        motivation: '',
                        volunteer_category: 'Event Volunteer',
                        photo_url: '',
                        consent: false
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Step Segment Switch */}
                  <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-100 border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setActiveStep(1)}
                      className={`py-2 rounded-xl text-xs font-bold transition ${activeStep === 1
                        ? 'bg-emerald-700 text-white shadow-sm'
                        : 'text-slate-700 hover:text-slate-950'
                        }`}
                    >
                      1. Personal Info
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStep(2)}
                      className={`py-2 rounded-xl text-xs font-bold transition ${activeStep === 2
                        ? 'bg-emerald-700 text-white shadow-sm'
                        : 'text-slate-700 hover:text-slate-950'
                        }`}
                    >
                      2. Role & Interests
                    </button>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                      {errorMsg}
                    </div>
                  )}

                  {activeStep === 1 ? (
                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.full_name}
                          onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                          placeholder="e.g. Priya Sharma"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="priya@example.com"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-xs sm:text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Phone / WhatsApp *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 98765..."
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-xs sm:text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            City / Location *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            placeholder="e.g. Mumbai"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-xs sm:text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Age *
                          </label>
                          <input
                            type="number"
                            min={14}
                            max={99}
                            required
                            value={formData.age}
                            onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 18 })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-xs sm:text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Education / Occupation
                        </label>
                        <input
                          type="text"
                          value={formData.occupation}
                          onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                          placeholder="e.g. College Student / Graphic Designer"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-xs sm:text-sm"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveStep(2)}
                        className="w-full py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md transition"
                      >
                        Next: Select Volunteer Role →
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Preferred Volunteer Role *
                        </label>
                        <select
                          value={formData.volunteer_category}
                          onChange={(e) => setFormData({ ...formData, volunteer_category: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-xs sm:text-sm bg-white"
                        >
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Availability *
                        </label>
                        <select
                          value={formData.availability}
                          onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-xs sm:text-sm bg-white"
                        >
                          <option value="Weekends (Saturday & Sunday)">Weekends (Saturday & Sunday)</option>
                          <option value="Weekdays (Evenings)">Weekdays (Evenings)</option>
                          <option value="Flexible / As Needed">Flexible / As Needed</option>
                          <option value="Full-time Internship">Full-time Internship</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Areas of Interest
                        </label>
                        <div className="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto pr-1">
                          {interestOptions.map((opt) => (
                            <label
                              key={opt}
                              className={`flex items-center gap-1.5 p-2 rounded-xl border cursor-pointer text-[11px] font-medium transition ${formData.areas_of_interest.includes(opt)
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold'
                                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                              <input
                                type="checkbox"
                                checked={formData.areas_of_interest.includes(opt)}
                                onChange={() => handleInterestToggle(opt)}
                                className="rounded text-emerald-600 focus:ring-emerald-500"
                              />
                              <span className="truncate">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Why do you want to volunteer? *
                        </label>
                        <textarea
                          rows={2}
                          required
                          value={formData.motivation}
                          onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                          placeholder="Briefly tell us what excites you about our grassroots mission..."
                          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-xs"
                        />
                      </div>

                      {/* Photo Upload */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Profile Photo (Optional)
                        </label>
                        <div className="flex items-center gap-2.5">
                          <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">
                            <Upload className="w-3.5 h-3.5 text-emerald-700" />
                            <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </label>
                          {formData.photo_url && (
                            <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Attached
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Consent Checkbox */}
                      <div>
                        <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                          <input
                            type="checkbox"
                            required
                            checked={formData.consent}
                            onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                            className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                          />
                          <span className="text-[11px] text-slate-600 leading-snug">
                            I confirm the information is accurate and agree to volunteer guidelines of ZARIYA (The Unseen Hands).
                          </span>
                        </label>
                      </div>

                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveStep(1)}
                          className="py-3.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                        >
                          ← Back
                        </button>
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/20 transition transform hover:-translate-y-0.5 disabled:opacity-50"
                        >
                          {loading ? 'Submitting...' : 'Complete Volunteer Registration'}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
                    <Lock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Secure volunteer record • 100% Privacy protected</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
