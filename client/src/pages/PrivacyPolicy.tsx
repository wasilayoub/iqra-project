import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';
import { useOrg } from '../context/OrgContext';

export const PrivacyPolicy: React.FC = () => {
  const { settings } = useOrg();
  const orgName = settings?.org_name || 'ZARIYA';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 space-y-8">
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold uppercase">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Data Protection & Privacy</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500">
          Last Updated: 2026 • Applies to {orgName}
        </p>
      </div>

      <div className="prose prose-slate max-w-none text-sm text-slate-700 leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">1. Commitment to Privacy</h2>
          <p>
            At {orgName}, we treat the privacy of our volunteers, members, youth participants, donors, and visitors with utmost priority. This policy outlines how we collect, safeguard, and process personal data in compliance with relevant data protection legislation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">2. Personal Data We Collect</h2>
          <p>We may collect information you voluntarily provide through registration forms, including:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Contact details (Full Name, Email Address, Phone Number, City)</li>
            <li>Volunteer and Membership profile information (Education, Occupation, Skills, Passions)</li>
            <li>Uploaded identification or profile photographs</li>
            <li>Donation pledge details and communications</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">3. Non-Disclosure & Security</h2>
          <p>
            <strong>We strictly do NOT sell, rent, or publicly display private volunteer or member information</strong> (including phone numbers, email addresses, ages, or uploaded files). Information is accessible solely by authorized administrative coordinators for the purpose of community organizing and volunteer orientation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">4. Your Rights</h2>
          <p>
            You have the right to request access to the personal data we hold about you, request corrections, or request complete deletion of your records from our databases at any time by contacting{' '}
            <a href={`mailto:${settings?.email || 'contact@iqrayouth.org'}`} className="text-teal-700 underline font-semibold">
              {settings?.email || 'contact@iqrayouth.org'}
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
};
