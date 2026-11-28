import React from 'react';
import { SiteSettings } from '../types';
import { Shield, Landmark, Flame, Clock, Award } from 'lucide-react';

interface TrustFeaturesProps {
  settings: SiteSettings;
  lang: 'bn' | 'en';
}

export const TrustFeatures: React.FC<TrustFeaturesProps> = ({ settings, lang }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'shield':
        return <Shield className="w-7 h-7 text-red-500" />;
      case 'temple':
        return <Landmark className="w-7 h-7 text-red-500" />;
      case 'trident':
        return <Flame className="w-7 h-7 text-red-500" />;
      case 'support':
        return <Clock className="w-7 h-7 text-red-500" />;
      case 'guarantee':
        return <Award className="w-7 h-7 text-red-500" />;
      default:
        return <Shield className="w-7 h-7 text-red-500" />;
    }
  };

  return (
    <section className="relative z-20 -mt-6 sm:-mt-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#0e0a12]/95 border border-red-950/80 shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-sm">
        {settings.trustBoxes.map((box, idx) => (
          <div
            key={box.id || idx}
            className={`flex flex-col items-center text-center p-3 sm:p-4 rounded-xl transition-all duration-300 hover:bg-red-950/30 group ${
              idx === 4 ? 'col-span-2 md:col-span-1' : ''
            }`}
          >
            <div className="mb-2 p-2.5 rounded-full bg-red-950/40 border border-red-900/40 group-hover:border-red-600/60 group-hover:scale-110 transition-transform">
              {getIcon(box.icon)}
            </div>
            <h3 className="font-bengali font-bold text-sm sm:text-base text-zinc-100 group-hover:text-red-400 transition-colors">
              {lang === 'bn' ? box.titleBn : box.titleEn}
            </h3>
            <p className="text-[11px] sm:text-xs text-zinc-400 font-sans mt-0.5 leading-snug">
              {lang === 'bn' ? box.subtitleBn : box.subtitleEn}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
