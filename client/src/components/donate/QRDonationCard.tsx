import React, { useState } from 'react';
import { Eye, Copy, Check, ShieldCheck } from 'lucide-react';
import { useOrg } from '../../context/OrgContext';

export const QRDonationCard: React.FC = () => {
  const { settings } = useOrg();
  const [isQRVisible, setIsQRVisible] = useState(false);
  const [copiedUPI, setCopiedUPI] = useState(false);

  const upiId = settings?.ngo_upi_id || 'ngo@upi';
  const qrCodeUrl = settings?.ngo_qr_code_url || 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=ngo@upi';
  const orgName = settings?.org_name || 'NGO';

  const handleCopyUPI = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(upiId);
      setCopiedUPI(true);
      setTimeout(() => setCopiedUPI(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl relative overflow-hidden">
      {/* Security Header */}
      <div className="flex items-center justify-center gap-2 mb-6 pb-4 border-b border-slate-100">
        <ShieldCheck className="w-5 h-5 text-emerald-600" />
        <span className="text-sm font-bold text-slate-700">Official {orgName} UPI Account</span>
      </div>

      {/* QR Code Area */}
      <div className="flex flex-col items-center justify-center space-y-6">
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
          {/* QR Image container */}
          <div className={`w-full h-full rounded-2xl border-4 border-slate-100 overflow-hidden shadow-inner transition duration-500 ${!isQRVisible ? 'filter blur-xl scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
            <img 
              src={qrCodeUrl} 
              alt="Official NGO QR Code" 
              className="w-full h-full object-contain p-4 bg-white"
            />
          </div>
          
          {/* Blur Overlay & Show Button */}
          {!isQRVisible && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
              <button 
                onClick={() => setIsQRVisible(true)}
                className="flex items-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg transition transform hover:-translate-y-1"
              >
                <Eye className="w-5 h-5" />
                <span>Show QR Code</span>
              </button>
              <span className="text-xs text-slate-500 mt-3 font-medium bg-white/80 px-3 py-1 rounded-full">Secure Payment Gateway</span>
            </div>
          )}
        </div>

        {/* UPI Details */}
        {isQRVisible && (
          <div className="w-full animate-fade-in space-y-4">
             <div className="text-center space-y-1">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wide">Scan using any UPI App</p>
                <div className="flex justify-center gap-3 opacity-70 mt-2">
                    <span className="text-xs font-mono font-medium bg-slate-100 px-2 py-1 rounded">GPay</span>
                    <span className="text-xs font-mono font-medium bg-slate-100 px-2 py-1 rounded">PhonePe</span>
                    <span className="text-xs font-mono font-medium bg-slate-100 px-2 py-1 rounded">Paytm</span>
                    <span className="text-xs font-mono font-medium bg-slate-100 px-2 py-1 rounded">BHIM</span>
                </div>
             </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center gap-3 mt-4">
              <span className="text-sm text-slate-600 font-medium">Or pay directly to our UPI ID:</span>
              <div className="flex items-center gap-3 w-full bg-white border border-slate-200 p-2 pl-4 rounded-xl shadow-sm">
                <span className="font-mono font-bold text-slate-800 text-base flex-grow truncate">{upiId}</span>
                <button
                  onClick={handleCopyUPI}
                  className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800 rounded-lg font-bold text-xs transition flex-shrink-0"
                >
                  {copiedUPI ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedUPI ? 'Copied' : 'Copy ID'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
