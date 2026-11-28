import React from 'react';
import { ServiceItem, SiteSettings } from '../types';
import { WhatsAppIcon } from './Icons';
import { X, CheckCircle2, HelpCircle, Shield, Sparkles, MessageCircle } from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  settings: SiteSettings;
  lang: 'bn' | 'en';
  onClose: () => void;
  onBookConsultation: (service: ServiceItem) => void;
  onOpenDakshina?: (service: ServiceItem) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  settings,
  lang,
  onClose,
  onBookConsultation,
  onOpenDakshina,
}) => {
  if (!service) return null;

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Guruji, I am interested in ${service.titleEn} (${service.titleBn}). Please guide me.`
    );
    const cleanNum = settings.whatsappNumber.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#0c090e] border border-red-900/60 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.3)] overflow-hidden my-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 border border-red-900/80 text-zinc-300 hover:text-white hover:border-red-500 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image Header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-black">
          <img
            src={service.image}
            alt={service.titleBn}
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src.includes('/assets/images/')) {
                target.src = target.src.replace('/assets/images/', '/src/assets/images/');
              }
            }}
            className="w-full h-full object-cover object-center filter brightness-[0.8] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c090e] via-[#0c090e]/40 to-transparent" />

          {/* Title overlay */}
          <div className="absolute bottom-4 left-6 right-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/80 border border-red-700/60 text-xs font-cinzel text-red-300 uppercase tracking-widest mb-2">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span>{service.category.toUpperCase()} TANTRA</span>
            </div>
            <h2 className="font-bengali text-2xl sm:text-4xl font-bold text-white drop-shadow-md">
              {lang === 'bn' ? service.titleBn : service.titleEn}
            </h2>
            <p className="font-bengali text-sm text-red-300/90 mt-1">
              {lang === 'bn' ? service.subtitleBn : service.subtitleEn}
            </p>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[60vh] overflow-y-auto">
          {/* Overview Prose */}
          <div>
            <h3 className="text-base font-cinzel tracking-wider text-red-500 uppercase font-semibold mb-2">
              {lang === 'bn' ? 'সেবা পরিচিতি ও গুরুত্ব' : 'Overview & Spiritual Significance'}
            </h3>
            <p className="font-bengali text-sm sm:text-base text-zinc-300 leading-relaxed">
              {lang === 'bn' ? service.fullDescBn : service.fullDescEn}
            </p>
          </div>

          {/* Benefits / What We Offer */}
          <div>
            <h3 className="text-base font-cinzel tracking-wider text-red-500 uppercase font-semibold mb-3">
              {lang === 'bn' ? 'যেসব সমস্যার সমাধান মেলে' : 'Key Solutions & Benefits'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(lang === 'bn' ? service.benefitsBn : service.benefitsEn).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-[#140c15] border border-red-950/70"
                >
                  <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span className="font-bengali text-xs sm:text-sm text-zinc-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Consultation Process Steps */}
          <div>
            <h3 className="text-base font-cinzel tracking-wider text-red-500 uppercase font-semibold mb-3">
              {lang === 'bn' ? 'পরামর্শ ও ক্রিয়া সম্পন্ন করার নিয়ম' : 'Step-by-Step Ritual Process'}
            </h3>
            <div className="space-y-2.5">
              {(lang === 'bn' ? service.processBn : service.processEn).map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#140c15] border border-zinc-900"
                >
                  <span className="w-6 h-6 rounded-full bg-red-950 border border-red-800 text-red-400 font-cinzel text-xs flex items-center justify-center font-bold">
                    {idx + 1}
                  </span>
                  <span className="font-bengali text-xs sm:text-sm text-zinc-300">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          {service.faqs && service.faqs.length > 0 && (
            <div>
              <h3 className="text-base font-cinzel tracking-wider text-red-500 uppercase font-semibold mb-3">
                {lang === 'bn' ? 'সাধারণ জিজ্ঞাসা (FAQ)' : 'Frequently Asked Questions'}
              </h3>
              <div className="space-y-3">
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#140d16] border border-red-950/60">
                    <h4 className="font-bengali font-bold text-sm text-red-400 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-red-500" />
                      {lang === 'bn' ? faq.questionBn : faq.questionEn}
                    </h4>
                    <p className="font-bengali text-xs sm:text-sm text-zinc-300 mt-1.5 leading-relaxed pl-6">
                      {lang === 'bn' ? faq.answerBn : faq.answerEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Privacy Guarantee Note */}
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-red-950/30 border border-red-900/40 text-xs text-zinc-300">
            <Shield className="w-5 h-5 text-red-500 shrink-0" />
            <span>
              {lang === 'bn'
                ? '১০০% গোপনীয়তার সাথে আপনার নাম, সমস্যা ও প্রতিকার সম্পন্ন করা হয়। কোনো তৃতীয় পক্ষ জানতে পারবে না।'
                : '100% Strict Confidentiality Guaranteed. All discussions and remedies are kept strictly between you and Guruji.'}
            </span>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="p-5 sm:p-6 bg-[#08050a] border-t border-red-950 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200"
          >
            {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleWhatsApp}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-emerald-950/70 border border-emerald-700/80 text-emerald-300 hover:bg-emerald-900/80 hover:text-white text-xs font-medium font-cinzel transition-all cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onBookConsultation(service);
              }}
              className="glow-red-button px-5 py-2.5 rounded-lg text-white font-bengali font-bold text-xs sm:text-sm tracking-wide cursor-pointer flex items-center gap-1.5"
            >
              <span>{lang === 'bn' ? 'সেবা কনফিগার ও পরামর্শ আবেদন করুন →' : 'Customize Service & Consult →'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
