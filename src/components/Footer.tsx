import React from 'react';
import { SiteSettings } from '../types';
import { TridentLogo, WhatsAppIcon } from './Icons';
import { Lock, Heart } from 'lucide-react';

interface FooterProps {
  settings: SiteSettings;
  lang: 'bn' | 'en';
  onNavigate: (section: string) => void;
  onOpenLegal: (type: 'privacy' | 'terms' | 'disclaimer') => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  lang,
  onNavigate,
  onOpenLegal,
  onOpenAdmin,
}) => {
  return (
    <footer className="bg-[#050307] border-t border-red-950/70 pt-16 pb-24 sm:pb-28 text-zinc-400 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-red-950/50">
          
          {/* Col 1: Brand Lockup & Tagline (5 Cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {settings.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt={settings.websiteName}
                  className="w-8 h-10 object-contain bg-transparent filter drop-shadow-[0_0_8px_rgba(220,38,38,0.4)]"
                />
              ) : (
                <TridentLogo className="w-8 h-10 text-red-600" />
              )}
              <div>
                <span className="font-cinzel font-black text-xl tracking-[0.16em] text-red-600 uppercase block drop-shadow-[0_0_10px_rgba(220,38,38,0.4)]">
                  {settings.websiteName}
                </span>
                <span className="text-[11px] tracking-[0.2em] uppercase text-zinc-400 font-cinzel">
                  {settings.footerTagline || 'Your Problem... Our Power...'}
                </span>
              </div>
            </div>

            <p className="font-bengali text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
              {lang === 'bn'
                ? 'কামাখ্যা ও তারাপীঠের প্রাচীন তান্ত্রিক অনুশাসন ও বৈদিক শবর সাধনার নির্ভরযোগ্য প্রতিষ্ঠান। শতভাগ গোপনীয়তায় জীবনের সমস্ত কঠিন সমস্যার প্রতিকার।'
                : 'Sanctified esoteric spiritual consultation center. Offering astrological, tantric and spiritual guidance with unyielding confidentiality.'}
            </p>

            <div className="text-xs text-zinc-500 font-sans">
              <span>{settings.phone}</span> • <span>{settings.email}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links (4 Cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-cinzel text-xs font-bold text-red-500 uppercase tracking-widest">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-bengali">
              <li>
                <button
                  onClick={() => {
                    onNavigate('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-red-400 transition-colors"
                >
                  {lang === 'bn' ? 'হোম পেজ' : 'Home'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-red-400 transition-colors"
                >
                  {lang === 'bn' ? 'সকল সেবা' : 'Services'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-red-400 transition-colors"
                >
                  {lang === 'bn' ? 'গুরুজি পরিচিতি' : 'About Guruji'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('testimonials')}
                  className="hover:text-red-400 transition-colors"
                >
                  {lang === 'bn' ? 'গ্রাহকদের মতামত' : 'Testimonials'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-red-400 transition-colors"
                >
                  {lang === 'bn' ? 'যোগাযোগ ও ঠিকানা' : 'Contact & Sanctum'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Social & WhatsApp (3 Cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-cinzel text-xs font-bold text-red-500 uppercase tracking-widest">
              Direct Contact
            </h4>
            
            <button
              onClick={() => {
                const text = encodeURIComponent(settings.whatsappDefaultMsg || 'Hello KALAA JADU');
                const cleanNum = settings.whatsappNumber.replace(/[^0-9]/g, '');
                window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank');
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-red-600/70 bg-red-950/40 hover:bg-red-900/60 text-red-300 hover:text-white text-xs font-medium font-cinzel transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)]"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
              <span>Chat on WhatsApp</span>
            </button>

            {/* Social Icons if configured */}
            <div className="flex items-center gap-3 pt-2">
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-red-400 hover:border-red-900 transition-colors"
                  aria-label="Facebook"
                >
                  <span className="font-bold text-xs">f</span>
                </a>
              )}
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-red-400 hover:border-red-900 transition-colors"
                  aria-label="Instagram"
                >
                  <span className="font-bold text-xs">IG</span>
                </a>
              )}
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-red-400 hover:border-red-900 transition-colors"
                  aria-label="YouTube"
                >
                  <span className="font-bold text-xs">▶</span>
                </a>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Bar matching design */}
        <div className="pt-8 flex flex-col items-center text-center space-y-3 text-xs text-zinc-500 font-bengali">
          <p className="font-cinzel text-zinc-400 tracking-wider">
            {settings.copyrightText || '© 2026 KALAA JADU. All Rights Reserved.'}
          </p>
          <p className="text-[11px] text-zinc-500 italic max-w-2xl">
            {settings.disclaimerText || (lang === 'bn'
              ? '*এই সাইটের সমস্ত তথ্য শুধুমাত্র আধ্যাত্মিক তথ্যের জন্য। কোনো অবৈধ বা বেআইনি কাজের জন্য আমরা দায়ী নই।'
              : '*All information provided is for spiritual consultation and awareness. Not intended to replace legal, medical, or licensed professional advice.')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-zinc-400 pt-1">
            <button
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-red-400 transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenLegal('terms')}
              className="hover:text-red-400 transition-colors"
            >
              Terms & Conditions
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenLegal('disclaimer')}
              className="hover:text-red-400 transition-colors"
            >
              Disclaimer
            </button>
            <span>•</span>
            {/* Admin entrance */}
            <button
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/80 hover:bg-red-950/80 border border-zinc-800 hover:border-red-700 text-zinc-400 hover:text-white transition-all text-[11px] font-cinzel cursor-pointer"
              title="Admin Panel"
            >
              <Lock className="w-3 h-3 text-red-500" />
              <span>Admin Access</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
