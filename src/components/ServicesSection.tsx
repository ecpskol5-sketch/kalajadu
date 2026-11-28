import React, { useState } from 'react';
import { ServiceItem } from '../types';
import { TridentDivider } from './Icons';
import { ArrowRight, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  services: ServiceItem[];
  lang: 'bn' | 'en';
  onSelectService: (service: ServiceItem) => void;
  onOpenConsultationWithService: (service: ServiceItem) => void;
  onOpenDakshina?: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  lang,
  onSelectService,
  onOpenConsultationWithService,
  onOpenDakshina,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', labelBn: 'সকল সেবা', labelEn: 'All Services' },
    { id: 'love', labelBn: 'প্রেম ও সম্পর্ক', labelEn: 'Love & Marriage' },
    { id: 'business', labelBn: 'ব্যবসা ও চাকরি', labelEn: 'Wealth & Career' },
    { id: 'protection', labelBn: 'শত্রু ও কালাজাদু রক্ষা', labelEn: 'Protection & Shields' },
  ];

  const filteredServices = services
    .filter((svc) => svc.published)
    .filter((svc) => {
      if (activeCategory === 'all') return true;
      if (activeCategory === 'love') return svc.category === 'love' || svc.category === 'vashikaran';
      if (activeCategory === 'business') return svc.category === 'business' || svc.category === 'career';
      if (activeCategory === 'protection') return svc.category === 'protection' || svc.category === 'life';
      return true;
    })
    .sort((a, b) => a.order - b.order);

  return (
    <section id="services" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Header section with Trident Ornament */}
      <div className="text-center mb-12">
        <TridentDivider title="OUR SERVICES" />
        <h2 className="font-cinzel text-2xl sm:text-4xl md:text-5xl font-black text-zinc-100 tracking-wider uppercase mt-1 drop-shadow-[0_2px_15px_rgba(220,38,38,0.3)]">
          POWERFUL BLACK MAGIC SERVICES
        </h2>
        <p className="max-w-2xl mx-auto mt-3 text-zinc-400 font-bengali text-sm sm:text-base leading-relaxed">
          {lang === 'bn'
            ? 'কামাখ্যা ও তারাপীঠের প্রাচীন গুপ্ত তন্ত্রের প্রত্যক্ষ শক্তি দ্বারা জীবনের জটিলতম সংকটের নিশ্চিত সমাধান।'
            : 'Unlocking ancient mystical tantric rites to overcome stubborn problems in love, wealth, career, and spiritual security.'}
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bengali transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-red-700 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)] border border-red-500 font-semibold'
                  : 'bg-[#120c15] text-zinc-400 hover:text-zinc-200 border border-zinc-800/80 hover:border-red-900/60'
              }`}
            >
              {lang === 'bn' ? cat.labelBn : cat.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of 8 Service Cards (Desktop 4 cards per row, Tablet 2, Mobile 1) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            onClick={() => onSelectService(service)}
            className="occult-card rounded-xl overflow-hidden group cursor-pointer flex flex-col justify-between border border-red-950/70 hover:border-red-600/80 transition-all duration-300"
          >
            {/* Thumbnail Image Container */}
            <div className="relative h-48 w-full overflow-hidden bg-black">
              <img
                src={service.image}
                alt={service.titleBn}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  // If /assets/images/ failed, try /src/assets/images/ or fallback placeholder
                  if (target.src.includes('/assets/images/')) {
                    target.src = target.src.replace('/assets/images/', '/src/assets/images/');
                  }
                }}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0a12] via-transparent to-transparent opacity-90" />
              
              {/* Category indicator */}
              <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/75 border border-red-900/60 text-[10px] uppercase font-cinzel text-red-300">
                {service.category}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bengali text-lg sm:text-xl font-bold text-zinc-100 group-hover:text-red-400 transition-colors line-clamp-1">
                  {lang === 'bn' ? service.titleBn : service.titleEn}
                </h3>
                <p className="font-bengali text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                  {lang === 'bn' ? service.subtitleBn : service.subtitleEn}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 mt-3 border-t border-red-950/50 flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="font-bengali flex items-center gap-1 text-red-500 group-hover:text-red-400">
                  {lang === 'bn' ? 'বিস্তারিত ও সেবা কনফিগার করুন' : 'Details & Customization'}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="text-[10px] text-zinc-500 font-cinzel uppercase tracking-widest">
                  100% Confidential
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
