import React from 'react';
import { TridentDivider } from './Icons';
import { SiteSettings } from '../types';
import { Shield, Award, Sparkles, Flame, Check } from 'lucide-react';

interface AboutGurujiSectionProps {
  settings: SiteSettings;
  lang: 'bn' | 'en';
  onOpenConsultation: () => void;
}

export const AboutGurujiSection: React.FC<AboutGurujiSectionProps> = ({ settings, lang, onOpenConsultation }) => {
  const gurujiPhoto = settings.gurujiPhotoUrl || '/assets/images/guruji_portrait_1790577120687.jpg';
  const gurujiTitle = lang === 'bn' ? (settings.gurujiTitleBn || 'তান্ত্রিক শিরোমণি গুরুদেব') : (settings.gurujiTitleEn || 'Tantrik Shiromani Gurudev');
  const gurujiExp = lang === 'bn' ? (settings.gurujiExperienceBn || '৩০+ বছরের সাধনা ও সিদ্ধি') : (settings.gurujiExperienceEn || '30+ Years Tantra Sadhana');
  const gurujiQuote = lang === 'bn' ? (settings.gurujiQuoteBn || '“যেখানে মানুষের চেষ্টা শেষ হয়, সেখান থেকেই তন্ত্রের মহাশক্তি কাজ শুরু করে।”') : (settings.gurujiQuoteEn || '"Where human efforts reach an impasse, the ancient power of authentic Tantra begins."');
  const gurujiBio = lang === 'bn' ? (settings.gurujiBioBn || 'শ্রদ্ধেয় গুরুজি আসামের কামরূপ কামাখ্যা এবং বীরভূমের মহাপবিত্র তারাপীঠ মহাশ্মশানে বহু বৎসর কঠোর মৌন ও নিশাব্রত সাধনা সম্পন্ন করেছেন। শবর মন্ত্র, শ্রীবিদ্যা এবং বামমার্গের নিগূঢ় তত্ত্বসিদ্ধি অর্জন করে তিনি নিঃস্বার্থভাবে আর্ত মানুষের কল্যাণে আত্মনিয়োগ করেছেন।') : (settings.gurujiBioEn || 'Having spent decades in intense nocturnal tapasya at Kamakhya Peeth and Tarapith Cremation Grounds, Guruji mastered rare Shabar mantras, Sri Vidya, and protective occult rites.');

  return (
    <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-12">
        <TridentDivider title="SPIRITUAL MASTER" />
        <h2 className="font-bengali text-2xl sm:text-4xl font-bold text-zinc-100 tracking-wide mt-1">
          {lang === 'bn' ? 'শ্রদ্ধেয় গুরুজি পরিচিতি' : 'About Tantra Shiromani Guruji'}
        </h2>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-zinc-400 font-bengali mt-2">
          {lang === 'bn'
            ? 'কামাখ্যাপীঠ ও তারাপীঠের প্রাচীন সাধনা পরম্পরায় দীক্ষিত তান্ত্রিক সাধক।'
            : 'Initiated in the sacred occult traditions of Tarapith and Kamakhya with 30+ years of ascetic mastery.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0d0910] border border-red-950/80 rounded-3xl p-6 sm:p-10 shadow-[0_0_40px_rgba(0,0,0,0.8)]">
        {/* Guruji Portrait (5 Cols) */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="relative w-full max-w-md aspect-[4/5] rounded-2xl overflow-hidden border-2 border-red-900/60 shadow-[0_0_30px_rgba(220,38,38,0.4)]">
            <img
              src={gurujiPhoto}
              alt="Tantra Specialist Guruji"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top filter brightness-95 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <span className="font-bengali text-lg sm:text-xl font-bold text-white block">
                {gurujiTitle}
              </span>
              <span className="text-xs text-red-400 font-cinzel uppercase tracking-widest">
                {gurujiExp}
              </span>
            </div>
          </div>
        </div>

        {/* Guruji Background Details (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-cinzel text-red-500 uppercase tracking-widest font-semibold flex items-center gap-2">
              <Flame className="w-4 h-4 text-red-500" />
              {lang === 'bn' ? 'গুপ্ত তন্ত্র সাধনার উত্তরাধিকার' : 'Lineage of Esoteric Tantra'}
            </span>
            <h3 className="font-bengali text-2xl sm:text-3xl font-bold text-white leading-snug">
              {gurujiQuote}
            </h3>
            <p className="font-bengali text-sm sm:text-base text-zinc-300 leading-relaxed">
              {gurujiBio}
            </p>
          </div>

          {/* Core Principles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            {[
              {
                titleBn: '১০০% গোপনীয়তা ও সম্মান',
                titleEn: 'Absolute Confidentiality',
                descBn: 'কোনো ভক্তের নাম বা সমস্যা বাইরে প্রকাশ করা হয় না।',
                descEn: 'Your secrets and consultations remain locked forever.',
              },
              {
                titleBn: 'সাত্ত্বিক ও কল্যাণকর উদ্দেশ্য',
                titleEn: 'Benevolent Ethical Purpose',
                descBn: 'কেবলমাত্র অন্যায় দূর ও সম্পর্ক রক্ষার ক্রিয়া পরিচালিত হয়।',
                descEn: 'Never utilized for harmful or unethical destruction.',
              },
              {
                titleBn: 'সরাসরি প্রত্যক্ষ পরামর্শ',
                titleEn: 'Direct One-on-One Guidance',
                descBn: 'কোনো মধ্যস্থতাকারী ছাড়া সরাসরি গুরুজির সাথে পরামর্শ।',
                descEn: 'No middlemen; direct connection with the master.',
              },
              {
                titleBn: 'দূরবর্তী হোম ও সংকল্প',
                titleEn: 'Distant Sankalp Rites',
                descBn: 'দেশ ও বিদেশের ভক্তদের জন্য ফটো-নামে সিদ্ধি ক্রিয়া।',
                descEn: 'Facilitating rites for international devotees via photo & gotra.',
              },
            ].map((p, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#140c16] border border-red-950/70 space-y-1"
              >
                <div className="flex items-center gap-2 text-red-400 font-bengali font-bold text-sm">
                  <Check className="w-4 h-4 text-red-500 shrink-0" />
                  <span>{lang === 'bn' ? p.titleBn : p.titleEn}</span>
                </div>
                <p className="text-xs text-zinc-400 font-bengali pl-6 leading-relaxed">
                  {lang === 'bn' ? p.descBn : p.descEn}
                </p>
              </div>
            ))}
          </div>

          {/* Action CTA */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="glow-red-button px-6 py-3 rounded-full text-white font-bengali font-bold text-sm tracking-wide cursor-pointer shadow-[0_0_20px_rgba(220,38,38,0.5)]"
            >
              {lang === 'bn' ? 'গুরুজির সাথে পরামর্শ করুন →' : 'Schedule Consultation with Guruji →'}
            </button>
            <span className="text-xs text-zinc-400 font-cinzel">
              Tarapith Ashram • Kolkata Sanctum
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
