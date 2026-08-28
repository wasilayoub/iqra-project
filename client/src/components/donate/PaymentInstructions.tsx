import React from 'react';

export const PaymentInstructions: React.FC = () => {
  const steps = [
    "Open your preferred UPI application.",
    "Scan the QR code shown above or copy the UPI ID.",
    "Enter your selected donation amount.",
    "Verify that the recipient name exactly matches the NGO's official name.",
    "Complete the payment securely within your app.",
    "Keep your UPI transaction/reference ID handy for the next step."
  ];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
      <h3 className="text-lg font-extrabold text-slate-900 mb-5 border-b border-slate-100 pb-4">
        Payment Instructions
      </h3>
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={index} className="flex gap-4">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-sm border border-emerald-200">
              {index + 1}
            </span>
            <p className="text-sm text-slate-700 leading-relaxed pt-0.5 font-medium">
              {index === 3 ? (
                <>Verify that the recipient name is <strong className="text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded">the NGO's official name</strong>.</>
              ) : (
                step
              )}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
};
