import React from 'react';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  lang: 'bn' | 'en';
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, videoUrl, lang }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#09070a] border border-red-900/60 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.4)] overflow-hidden my-6">
        
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#12080f] border-b border-red-950 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-red-500">▶</span>
            <span className="font-cinzel text-xs sm:text-sm font-semibold text-zinc-200 tracking-wider uppercase">
              {lang === 'bn' ? 'কামাখ্যা ও তারাপীঠ তন্ত্র সাধনা প্রামাণ্যচিত্র' : 'Tarapith & Kamakhya Tantra Documentary'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full bg-black/60 hover:bg-red-950 text-zinc-400 hover:text-white"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Frame */}
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0"
            title="Tantra Rituals"
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Description / Caption */}
        <div className="p-4 bg-[#0a070c] border-t border-red-950/60 flex items-center justify-between text-xs text-zinc-400">
          <span className="font-bengali">
            {lang === 'bn'
              ? 'শবর মন্ত্র জপ ও অগ্নিহোত্র যজ্ঞের মাধ্যমে নেতিবাচক শক্তি বিনাশের প্রাচীন দৃশ্য।'
              : 'Sacred nocturnal fire invocations performing purification and hex dispersal.'}
          </span>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-white font-medium"
          >
            {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
          </button>
        </div>

      </div>
    </div>
  );
};
