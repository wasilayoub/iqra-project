import React from 'react';
import { useOrg } from '../context/OrgContext';

export const Terms: React.FC = () => {
  const { settings } = useOrg();
  const orgName = settings?.org_name || 'ZARIYA';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 space-y-8">
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Terms & Conditions
        </h1>
        <p className="text-xs text-slate-500">
          Last Updated: 2026 • Governed by Non-Profit Regulations
        </p>
      </div>

      <div className="prose prose-slate max-w-none text-sm text-slate-700 leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p>
            By accessing the {orgName} website, registering for events, or submitting volunteer/membership applications, you agree to comply with and be bound by these Terms and Conditions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">2. Code of Conduct</h2>
          <p>
            All volunteers, members, and program participants are expected to maintain an environment of mutual respect, inclusivity, and non-discrimination. Harassment, discrimination, or abusive conduct during foundation workshops or field events will result in immediate termination of membership.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">3. Intellectual Property</h2>
          <p>
            All curricula, event branding, photographs, articles, and software created within foundation programs belong to {orgName} unless explicitly open-sourced under Creative Commons or MIT licenses.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">4. Contact & Inquiries</h2>
          <p>
            For any legal or regulatory questions regarding these terms, please contact{' '}
            <a href={`mailto:${settings?.email || 'contact@iqrayouth.org'}`} className="text-teal-700 underline font-semibold">
              {settings?.email || 'contact@iqrayouth.org'}
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
};
