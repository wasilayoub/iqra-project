import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface DonationReferenceProps {
  reference: string;
}

export const DonationReference: React.FC<DonationReferenceProps> = ({ reference }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(reference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Donation Reference</span>
      </div>
      <div className="flex items-center justify-between bg-white rounded-xl border border-slate-200 p-3 shadow-sm">
        <span className="font-mono font-bold text-slate-800 text-lg">{reference}</span>
        <button
          onClick={handleCopy}
          className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition"
          title="Copy Reference"
        >
          {copied ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
        </button>
      </div>
      <p className="text-[11px] text-slate-500 leading-tight">
        * Please use this reference when submitting your donation details. It helps us securely match your form submission with your payment.
      </p>
    </div>
  );
};
