import React from 'react';
import { TestimonialItem } from '../types';
import { TridentDivider } from './Icons';
import { Star, User } from 'lucide-react';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
  lang: 'bn' | 'en';
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials, lang }) => {
  const published = testimonials.filter((t) => t.published);

  return (
    <section id="testimonials" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-12">
        <TridentDivider title="TESTIMONIALS" />
        <h2 className="font-bengali text-2xl sm:text-4xl font-bold text-zinc-100 tracking-wide mt-1">
          {lang === 'bn' ? 'গ্রাহকদের মতামত' : 'Client Testimonials & Experiences'}
        </h2>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-zinc-400 font-bengali mt-2">
          {lang === 'bn'
            ? 'যাঁরা গুরুজির পরামর্শ ও তন্ত্র ক্রিয়ার মাধ্যমে জীবনে নতুন আলো ও স্বস্তি ফিরে পেয়েছেন।'
            : 'Genuine words from individuals whose broken relationships, stalled businesses, and spiritual distress found solace.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {published.slice(0, 3).map((item) => (
          <div
            key={item.id}
            className="p-6 sm:p-7 rounded-2xl bg-[#0d0910] border border-red-950/70 hover:border-red-600/70 shadow-[0_4px_20px_rgba(0,0,0,0.6)] flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1"
          >
            {/* Top row with Avatar and Stars */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-950/60 border border-red-900/60 flex items-center justify-center text-red-400 group-hover:scale-105 transition-transform shrink-0">
                <User className="w-6 h-6" />
              </div>
              <div>
                <div className="flex text-red-500 gap-0.5 mb-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current text-red-500" />
                  ))}
                </div>
                <div className="text-[11px] text-zinc-500 font-cinzel uppercase tracking-wider">
                  {lang === 'bn' ? item.serviceBn : item.serviceEn}
                </div>
              </div>
            </div>

            {/* Review quote */}
            <p className="font-bengali text-xs sm:text-sm text-zinc-300 leading-relaxed italic mb-4">
              {lang === 'bn' ? item.reviewBn : item.reviewEn}
            </p>

            {/* Author */}
            <div className="pt-3 border-t border-red-950/60 flex items-center justify-between">
              <span className="font-bengali font-bold text-sm text-zinc-200">
                — {lang === 'bn' ? item.nameBn : item.nameEn}
              </span>
              <span className="text-[11px] text-zinc-500">
                {lang === 'bn' ? item.locationBn : item.locationEn}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
