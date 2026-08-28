import React, { useState, useEffect } from 'react';
import {
  Heart,
  ShieldCheck,
  Building2,
  Copy,
  Check
} from 'lucide-react';
import { useOrg } from '../context/OrgContext';
import { DonationAmountSelector } from '../components/donate/DonationAmountSelector';
import { DonationReference } from '../components/donate/DonationReference';
import { QRDonationCard } from '../components/donate/QRDonationCard';
import { PaymentInstructions } from '../components/donate/PaymentInstructions';
import { DonationConfirmationLink } from '../components/donate/DonationConfirmationLink';

export const Donate: React.FC = () => {
  const { settings } = useOrg();
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(1000);
  const [customAmount, setCustomAmount] = useState('2500');
  const [copiedBank, setCopiedBank] = useState(false);
  const [donationRef, setDonationRef] = useState('');

  useEffect(() => {
    // Generate a unique donation reference on mount
    const randomString = Math.random().toString(36).substring(2, 7).toUpperCase();
    setDonationRef(`NGO-2026-${randomString}`);
  }, []);

  const handleCopyBankDetails = () => {
    if (settings?.bank_details && navigator.clipboard) {
      navigator.clipboard.writeText(settings.bank_details);
      setCopiedBank(true);
      setTimeout(() => setCopiedBank(false), 2500);
    }
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Header */}
      <section className="bg-slate-950 text-white py-20 text-center relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -top-24 left-1/4 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 border border-amber-500/30">
            <Heart className="w-4 h-4 text-amber-400" />
            <span>Support Our Grassroots Work</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Donate & Empower Tomorrow's Leaders
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            100% of your tax-deductible donation in Rupees (₹) directly funds youth technology labs, community reforestation, and student sponsorships.
          </p>
        </div>
      </section>

      {/* Main Donation Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* IMPORTANT ACTION: Instructions and Confirmation */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-500 shadow-xl relative animate-fade-in">
          <div className="absolute -top-4 left-6 bg-emerald-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md">
            Step 1: Read Instructions
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-2">
            <PaymentInstructions />
            <DonationConfirmationLink />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Why Support & Transparency */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                100% Transparent Non-Profit
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
                Where Does Your Contribution Go?
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {settings?.donation_info ||
                  'Your generous contribution directly funds youth leadership bootcamps, digital literacy labs, clean energy projects, and emergency student grants. Every rupee is audited and 100% transparent.'}
              </p>
            </div>

            {/* Impact Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
                <span className="text-2xl font-black text-teal-700">85%</span>
                <h4 className="text-sm font-bold text-slate-900">Direct Field Programs</h4>
                <p className="text-xs text-slate-500">Curricula, lab equipment, instructors, saplings, and relief hampers.</p>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
                <span className="text-2xl font-black text-amber-600">10%</span>
                <h4 className="text-sm font-bold text-slate-900">Volunteer Logistics & Welfare</h4>
                <p className="text-xs text-slate-500">Field transportation, meals, safety equipment, and orientations.</p>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
                <span className="text-2xl font-black text-slate-700">5%</span>
                <h4 className="text-sm font-bold text-slate-900">Auditing & Administration</h4>
                <p className="text-xs text-slate-500">Legal compliance, annual independent audit, and web platform hosting.</p>
              </div>

              <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-200 shadow-sm space-y-2">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <h4 className="text-sm font-bold text-emerald-950">Tax Exemption</h4>
                <p className="text-xs text-emerald-900">
                  {settings?.tax_exemption_note || 'Official registered non-profit organization status. Donations are eligible for tax deduction.'}
                </p>
              </div>
            </div>

            {/* Official Bank Details Section (Live Editable) */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <Building2 className="w-5 h-5" />
                  <span>Official Bank & Direct UPI / NEFT Transfer</span>
                </div>
                <button
                  onClick={handleCopyBankDetails}
                  className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700"
                >
                  {copiedBank ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedBank ? 'Copied' : 'Copy Details'}</span>
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 whitespace-pre-line leading-relaxed">
                {settings?.bank_details ||
                  'Bank Name: [EDITABLE IN ADMIN]\nAccount Name: ZARIYA Foundation\nAccount Number: [EDITABLE IN ADMIN]\nIFSC Code: [EDITABLE IN ADMIN]\nUPI ID: [EDITABLE IN ADMIN]'}
              </div>

              <p className="text-[11px] text-slate-400 italic">
                * Note: Administrators can update official bank numbers, IFSC codes, and UPI details at any time from the Admin Settings console.
              </p>
            </div>
          </div>

          {/* Right Column: Secure Donation Flow */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl">
              <DonationAmountSelector 
                selectedAmount={selectedAmount}
                setSelectedAmount={setSelectedAmount}
                customAmount={customAmount}
                setCustomAmount={setCustomAmount}
              />
            </div>
            
            <DonationReference reference={donationRef} />
            
            <QRDonationCard />
          </div>
        </div>
      </section>
    </div>
  );
};
