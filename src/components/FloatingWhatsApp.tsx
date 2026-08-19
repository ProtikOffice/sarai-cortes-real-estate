import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/business';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-auto">
      {/* Interactive Tooltip Card */}
      {showTooltip && (
        <div className="relative mb-3 bg-white rounded-2xl p-3.5 shadow-xl border border-slate-200 max-w-[260px] animate-bounce-short text-left">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
            aria-label="Close notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-bold text-slate-900">Chat with Sarai</span>
          </div>
          <p className="text-xs text-slate-600 leading-snug">
            Have questions about a home in St. Cloud? Send a quick WhatsApp message!
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        id="floating-whatsapp-button"
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sarai on WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-emerald-300"
      >
        <MessageCircle className="w-7 h-7 fill-current transition-transform group-hover:scale-110" />
        <span className="sr-only">Chat with Sarai on WhatsApp</span>
        
        {/* Active status dot */}
        <span className="absolute top-0 right-0 block h-3.5 w-3.5 rounded-full bg-emerald-300 ring-2 ring-white" />
      </a>
    </div>
  );
};
