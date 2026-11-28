import React from 'react';
import { SiteSettings } from '../types';
import { ArrowRight, Flame } from 'lucide-react';

interface ProofCtaSectionProps {
  settings: SiteSettings;
  lang: 'bn' | 'en';
  onOpenConsultation: () => void;
}

export const ProofCtaSection: React.FC<ProofCtaSectionProps> = ({ settings, lang, onOpenConsultation }) => {
  const bannerImage = settings.proofBannerUrl || '/assets/images/altar_proof_banner_1790577099294.jpg';
  const headingText = lang === 'bn' ? (settings.proofTitleBn || 'প্রমাণ সহ সমাধান') : (settings.proofTitleEn || 'Guaranteed Spiritual Remedies');
  const descText = lang === 'bn'
    ? (settings.proofDescBn || 'আমরা বহু বছরের অভিজ্ঞতাসম্পন্ন তান্ত্রিক ও কালাজাদু বিশেষজ্ঞদের একটি দল, যারা প্রাচীন তন্ত্র মন্ত্রের সাহায্যে আপনার সমস্যা সমাধানে পাশে আছি।')
    : (settings.proofDescEn || 'With decades of austere Tantra Sadhana at Tarapith and Kamakhya, our team dispels generational curses and untangles the deepest relationship, business, and health dilemmas.');

  return (
    <section className="relative my-16 sm:my-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-red-900/60 shadow-[0_0_40px_rgba(220,38,38,0.3)] bg-black">
        
        {/* Cinematic Altar Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={bannerImage}
            alt="Tantric Ritual Altar"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-[1.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/70 sm:to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        </div>

        {/* Content Layout matching uploaded image */}
        <div className="relative z-10 p-6 sm:p-12 md:p-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Main Copy (8 Cols) */}
          <div className="md:col-span-8 text-left space-y-4">
            <span className="font-bengali text-xs sm:text-sm tracking-widest text-zinc-300 uppercase flex items-center gap-2">
              <span className="text-red-500">✦</span>
              {lang === 'bn' ? 'আপনার জীবনের সব সমস্যার সমাধান' : 'Direct Solutions For Life Crises'}
            </span>

            {/* Glowing Red Heading */}
            <h2 className="font-bengali text-3xl sm:text-5xl md:text-6xl font-black text-red-600 drop-shadow-[0_0_25px_rgba(220,38,38,0.7)] tracking-tight">
              {headingText}
            </h2>

            <p className="font-bengali text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
              {descText}
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenConsultation}
                className="glow-red-button px-7 sm:px-9 py-3.5 sm:py-4 rounded-full text-white font-bengali font-bold text-sm sm:text-base tracking-wide flex items-center gap-3 cursor-pointer group shadow-[0_0_30px_rgba(220,38,38,0.6)]"
              >
                <span>{lang === 'bn' ? 'আমার সমস্যা বলুন →' : 'Submit Your Problem →'}</span>
              </button>
            </div>
          </div>

          {/* Right Trust Pillars & OM (4 Cols) */}
          <div className="md:col-span-4 flex flex-col items-center md:items-end justify-center text-center md:text-right space-y-2.5 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-red-950/80 md:pl-8">
            <div className="space-y-1.5 font-bengali text-sm sm:text-base text-red-400 font-medium">
              <div className="text-zinc-200">{lang === 'bn' ? 'অভিজ্ঞতা' : 'Decades of Experience'}</div>
              <div className="text-zinc-200">{lang === 'bn' ? 'গোপনীয়তা' : 'Strict Confidentiality'}</div>
              <div className="text-zinc-200">{lang === 'bn' ? 'বিশ্বাস' : 'Unbroken Trust'}</div>
              <div className="text-red-500 font-bold">{lang === 'bn' ? 'আমাদের প্রতিশ্রুতি' : 'Our Lifelong Commitment'}</div>
            </div>

            {/* Sacred Om Symbol Glowing */}
            <div className="pt-2">
              <span className="text-5xl sm:text-6xl font-serif text-red-600 select-none drop-shadow-[0_0_20px_rgba(239,68,68,0.8)] animate-pulse-glow">
                ॐ
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
