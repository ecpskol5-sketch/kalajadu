import React from 'react';
import { SiteSettings } from '../types';
import { WhatsAppIcon, YantraIcon } from './Icons';
import { Play, Sparkles, ShieldCheck } from 'lucide-react';

interface HeroProps {
  settings: SiteSettings;
  lang: 'bn' | 'en';
  onOpenConsultation: () => void;
  onOpenVideo: () => void;
  onOpenWhatsApp: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  settings,
  lang,
  onOpenConsultation,
  onOpenVideo,
  onOpenWhatsApp
}) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Cinematic Artwork with Vignette and Gradient Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={settings.heroBannerUrl || '/assets/images/hero_guruji_tantra_1790577086688.jpg'}
          alt="KALAA JADU Tantra Sadhana"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter brightness-[0.72] contrast-[1.15]"
        />
        {/* Gradients to blend into background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050406] via-[#050406]/50 to-[#050406]/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050406] via-[#050406]/80 to-transparent" />
        {/* Subtle red ambiance radial glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-900/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            
            {/* Top Sub-tagline Ribbon */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-red-600 text-xs sm:text-sm">✦</span>
              <span className="font-cinzel text-xs sm:text-sm tracking-[0.22em] text-red-400 uppercase font-semibold">
                {lang === 'bn' ? settings.heroBadgeBn : settings.heroBadgeEn}
              </span>
              <span className="text-red-600 text-xs sm:text-sm">✦</span>
            </div>

            {/* Guruji Specialization Subheader */}
            <h2 className="text-sm sm:text-base md:text-lg text-zinc-300 font-bengali tracking-wide font-normal mb-1">
              {lang === 'bn'
                ? 'সত্যিকারের তন্ত্রসাধনা ও কালো জাদুর বিশেষজ্ঞ'
                : 'Authentic Tantra Sadhana & Ancient Occult Specialist'}
            </h2>

            {/* Main Headline (White) */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-6.5xl font-bengali font-bold text-white tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] leading-tight sm:leading-none my-1">
              {lang === 'bn' ? settings.heroTitleMainBn : settings.heroTitleMainEn}
            </h1>

            {/* Dripping / Glowing Blood Red Headline */}
            <div className="relative my-2 sm:my-3">
              <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bengali font-black text-red-600 tracking-tight drop-shadow-[0_0_35px_rgba(220,38,38,0.7)] hover:text-red-500 transition-colors select-none">
                {lang === 'bn' ? settings.heroTitleRedBn : settings.heroTitleRedEn}
              </span>
              <div className="h-[2px] w-full bg-gradient-to-r from-red-600 via-red-800 to-transparent shadow-[0_0_12px_#dc2626] mt-1" />
            </div>

            {/* Horizontal Service Pills / Categories */}
            <div className="my-3 text-xs sm:text-sm text-zinc-300/90 font-bengali flex flex-wrap items-center gap-x-2 gap-y-1">
              {lang === 'bn' ? (
                <>
                  <span className="text-red-400 font-medium">প্রেম</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">বিবাহ</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">ব্যবসা</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">চাকরি</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-red-400 font-medium">শত্রুদমন</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">রোগ</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">বশীকরণ</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">নজর দোষ এবং আরও অনেক কিছু...</span>
                </>
              ) : (
                <>
                  <span className="text-red-400 font-medium">Love Back</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">Marriage</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">Career</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">Business</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-red-400 font-medium">Enemy Shield</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">Vashikaran</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">Evil Eye Neutralization</span>
                </>
              )}
            </div>

            {/* Subtitle / Promise */}
            <p className="max-w-2xl text-sm sm:text-base text-zinc-300 font-bengali leading-relaxed mt-1 mb-6">
              {lang === 'bn' ? (
                <>
                  যে সমস্যাই হোক, <span className="text-red-500 font-semibold underline decoration-red-800">সমাধান আছে...</span>{' '}
                  শুধু দরকার সঠিক তন্ত্র মন্ত্র এবং অভিজ্ঞ গুরুজির প্রত্যক্ষ দিকনির্দেশনা!
                </>
              ) : (
                <>
                  {settings.heroSubtextEn}
                </>
              )}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Primary Glowing Red Button */}
              <button
                onClick={onOpenWhatsApp}
                className="glow-red-button px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-white font-bengali font-bold text-sm sm:text-base tracking-wide flex items-center gap-3 cursor-pointer group shadow-[0_0_25px_rgba(220,38,38,0.5)] hover:shadow-[0_0_35px_rgba(239,68,68,0.8)]"
              >
                <WhatsAppIcon className="w-5 h-5 text-emerald-300 group-hover:scale-110 transition-transform" />
                <span>{lang === 'bn' ? 'এখনই যোগাযোগ করুন →' : 'Contact Guruji Now →'}</span>
              </button>

              {/* Secondary Play Video Button */}
              <button
                onClick={onOpenVideo}
                className="flex items-center gap-3 px-5 py-3 rounded-full border border-red-950/80 bg-black/60 hover:bg-red-950/40 hover:border-red-600/70 text-zinc-300 hover:text-white transition-all cursor-pointer font-cinzel text-xs sm:text-sm tracking-wider uppercase group"
              >
                <span className="w-8 h-8 rounded-full bg-red-950/80 border border-red-700/80 flex items-center justify-center text-red-500 group-hover:bg-red-700 group-hover:text-white transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                <span>{lang === 'bn' ? 'Watch Our Video' : 'Watch Ritual Video'}</span>
              </button>
            </div>

            {/* Quick Consultation Form Trigger */}
            <div className="mt-5 text-xs text-zinc-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-red-500" />
              <span>
                {lang === 'bn' ? 'গোপন ফর্ম পূরণ করতে চান?' : 'Prefer confidential form?'}{' '}
                <button
                  onClick={onOpenConsultation}
                  className="text-red-400 underline hover:text-red-300 cursor-pointer ml-1 font-medium"
                >
                  {lang === 'bn' ? 'অনলাইন আবেদন করুন' : 'Submit Consultation Form'}
                </button>
              </span>
            </div>

          </div>

          {/* Right Banner / Talisman Shield Graphic as in design */}
          <div className="hidden lg:flex lg:col-span-4 flex-col items-center justify-center">
            <div className="relative p-6 rounded-2xl bg-gradient-to-b from-[#160c13]/90 via-[#0d070b]/95 to-[#060408] border border-red-900/40 shadow-[0_0_35px_rgba(185,28,28,0.25)] text-center max-w-xs group hover:border-red-600/60 transition-all">
              {/* Corner Ornaments */}
              <div className="absolute top-2 left-2 text-red-600 text-xs">❖</div>
              <div className="absolute top-2 right-2 text-red-600 text-xs">❖</div>
              <div className="absolute bottom-2 left-2 text-red-600 text-xs">❖</div>
              <div className="absolute bottom-2 right-2 text-red-600 text-xs">❖</div>

              <div className="relative mx-auto mb-4 w-28 h-28 flex items-center justify-center">
                <div className="absolute inset-0 bg-red-600/20 rounded-full blur-md animate-pulse-glow" />
                <img
                  src="/assets/images/trishul_yantra_insignia_1790577132939.jpg"
                  alt="Tantra Yantra Talisman"
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 object-contain filter drop-shadow-[0_0_15px_rgba(220,38,38,0.6)]"
                />
              </div>

              <h3 className="font-bengali text-lg font-bold text-white leading-snug">
                {lang === 'bn' ? 'ভয় নয়...' : 'Fear Not...'}
                <br />
                <span className="text-red-500 text-xl font-black">
                  {lang === 'bn' ? 'সমাধানই আমাদের লক্ষ্য' : 'Resolution Is Our Mission'}
                </span>
              </h3>

              <p className="font-bengali text-xs text-zinc-400 mt-2 leading-relaxed">
                {lang === 'bn'
                  ? 'কামাখ্যা ও তারাপীঠের প্রাচীন গুপ্ত তন্ত্রের প্রত্যক্ষ শক্তি দ্বারা শত শত ভক্ত শান্তি ও উদ্ধার পেয়েছেন।'
                  : 'Empowered through centuries-old Kamakhya & Tarapith tantric lineages.'}
              </p>

              <button
                onClick={onOpenConsultation}
                className="mt-4 w-full py-2 rounded-lg bg-red-950/60 hover:bg-red-900/80 border border-red-700/60 text-red-300 hover:text-white text-xs font-semibold font-bengali tracking-wide transition-colors cursor-pointer"
              >
                {lang === 'bn' ? 'সমস্যার গোপন সমাধান চান?' : 'Get Confidential Remedy'}
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
