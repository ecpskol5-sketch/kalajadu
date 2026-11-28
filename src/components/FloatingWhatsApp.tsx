import React from 'react';
import { SiteSettings } from '../types';
import { WhatsAppIcon } from './Icons';

interface FloatingWhatsAppProps {
  settings: SiteSettings;
  lang: 'bn' | 'en';
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ settings, lang }) => {
  if (!settings.enableFloatingWhatsApp) return null;

  const handleClick = () => {
    const text = encodeURIComponent(
      settings.whatsappDefaultMsg || 'Hello KALAA JADU, I would like to consult Guruji.'
    );
    const cleanNum = settings.whatsappNumber.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank');
  };

  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className="fixed bottom-5 right-5 z-40 flex items-center group cursor-pointer"
      onClick={handleClick}
    >
      {/* Tooltip on hover */}
      <div className="hidden sm:flex items-center mr-3 px-3 py-1.5 rounded-full bg-black/90 border border-emerald-600/70 text-emerald-400 text-xs font-medium shadow-[0_4px_15px_rgba(0,0,0,0.8)] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <span className="font-bengali">
          {lang === 'bn' ? 'সরাসরি গুরুজির সাথে চ্যাট করুন' : 'Instant WhatsApp Support'}
        </span>
      </div>

      {/* Button */}
      <div className="relative">
        {/* Glow Ring */}
        <div className="absolute -inset-1 rounded-full bg-emerald-500/40 blur-sm animate-pulse-glow" />
        <button
          className="relative flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs tracking-wider shadow-[0_0_20px_rgba(16,185,129,0.6)] hover:shadow-[0_0_30px_rgba(16,185,129,0.9)] transition-all transform hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span className="font-cinzel tracking-wider uppercase">
            {lang === 'bn' ? 'Chat Now' : 'Chat Now'}
          </span>
        </button>
      </div>
    </aside>
  );
};
