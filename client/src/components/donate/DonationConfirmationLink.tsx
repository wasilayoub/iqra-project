import React from 'react';
import { ExternalLink, AlertTriangle } from 'lucide-react';
import { useOrg } from '../../context/OrgContext';

export const DonationConfirmationLink: React.FC = () => {
  const { settings } = useOrg();
  const formUrl = settings?.google_form_url || '#';

  return (
    <div className="space-y-6">
      {/* Important Disclaimer */}
      <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-2xl p-5 shadow-sm">
        <div className="flex gap-3">
          <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-amber-900">Important Payment Note</h4>
            <p className="text-xs text-amber-800 leading-relaxed font-medium">
              After completing your payment in your UPI app, please submit your donation details below so the NGO can verify and officially record your contribution. This website does not directly process payments.
            </p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <a
        href={formUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-base shadow-xl shadow-emerald-500/20 transition transform hover:-translate-y-1"
      >
        <span>I've Completed My Donation</span>
        <ExternalLink className="w-5 h-5" />
      </a>
      
      <p className="text-center text-[11px] text-slate-500 font-medium">
        Clicking this button will open the official NGO donation reporting form in a new tab.
      </p>
    </div>
  );
};
