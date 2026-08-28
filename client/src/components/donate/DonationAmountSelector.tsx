import React from 'react';
import { IndianRupee } from 'lucide-react';

interface DonationAmountSelectorProps {
  selectedAmount: number | 'custom';
  setSelectedAmount: (amount: number | 'custom') => void;
  customAmount: string;
  setCustomAmount: (amount: string) => void;
}

export const DonationAmountSelector: React.FC<DonationAmountSelectorProps> = ({
  selectedAmount,
  setSelectedAmount,
  customAmount,
  setCustomAmount,
}) => {
  const donationTiers = [
    { amount: 500, label: '₹500' },
    { amount: 1000, label: '₹1,000' },
    { amount: 2500, label: '₹2,500' },
    { amount: 5000, label: '₹5,000' }
  ];

  return (
    <div className="space-y-4">
      <label className="block text-sm font-extrabold text-slate-800">
        Select Donation Amount (INR / ₹)
      </label>
      <div className="grid grid-cols-2 gap-3">
        {donationTiers.map((tier) => (
          <button
            key={tier.amount}
            type="button"
            onClick={() => setSelectedAmount(tier.amount)}
            className={`p-4 rounded-2xl border text-center transition ${
              selectedAmount === tier.amount
                ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-extrabold ring-2 ring-emerald-500'
                : 'border-slate-200 hover:bg-slate-50 text-slate-800 font-bold'
            }`}
          >
            <span className="text-xl">{tier.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-4">
        <button
          type="button"
          onClick={() => setSelectedAmount('custom')}
          className={`w-full py-3.5 px-5 rounded-2xl border text-sm font-bold transition flex items-center justify-between ${
            selectedAmount === 'custom'
              ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500'
              : 'border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <span>Custom Amount</span>
          <span>Other</span>
        </button>

        {selectedAmount === 'custom' && (
          <div className="mt-3 relative animate-fade-in">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-600">
              <IndianRupee className="w-5 h-5" />
            </span>
            <input
              type="number"
              min="50"
              step="50"
              required
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Enter amount in Rupees"
              className="w-full pl-11 pr-5 py-4 rounded-2xl border-2 border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 text-lg font-bold shadow-sm"
            />
          </div>
        )}
      </div>
    </div>
  );
};
