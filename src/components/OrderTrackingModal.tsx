import React, { useState } from 'react';
import { ConsultationRequest, SiteSettings } from '../types';
import { api } from '../services/api';
import { generateInvoicePDF } from '../services/invoiceGenerator';
import { TridentLogo, WhatsAppIcon } from './Icons';
import {
  Search,
  X,
  CheckCircle2,
  Clock,
  Sparkles,
  Download,
  AlertCircle,
  Flame,
  ShieldCheck,
  Compass,
} from 'lucide-react';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: SiteSettings;
  lang: 'bn' | 'en';
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  settings,
  lang,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchedOrder, setSearchedOrder] = useState<ConsultationRequest | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setSearchedOrder(null);

    try {
      const found = await api.trackOrder(searchQuery.trim());
      if (found) {
        setSearchedOrder(found);
      } else {
        setErrorMsg(
          lang === 'bn'
            ? 'কোনো অর্ডার পাওয়া যায়নি। অনুগ্রহ করে সঠিক Order ID (#ORD-2026-XXXX) বা ফোন নম্বর দিন।'
            : 'No order found with this Order ID or Phone number. Please verify and try again.'
        );
      }
    } catch {
      setErrorMsg(
        lang === 'bn'
          ? 'অনুসন্ধানে সমস্যা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।'
          : 'Unable to track order. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const trackingSteps = [
    {
      step: 1,
      titleBn: 'অর্ডার ও গুরুদক্ষিণা প্রাপ্ত',
      titleEn: 'Order & Dakshina Received',
      descBn: 'ক্লায়েন্টের আবেদন ও ট্রানজাকশন আইডি ডাটাবেজে নথিবদ্ধ হয়েছে।',
      descEn: 'Consultation request & transaction recorded for sanctum verification.',
    },
    {
      step: 2,
      titleBn: 'দক্ষিণা ও কুণ্ডলী যাচাই',
      titleEn: 'Payment & Kundali Diagnosis',
      descBn: 'গুরুজি ব্যক্তিগতভাবে জন্মতিথি ও সমস্যা বিশ্লেষণ করছেন।',
      descEn: 'Guruji is analyzing astral transits & spiritual root causes.',
    },
    {
      step: 3,
      titleBn: 'পবিত্র সংকল্প ও হোম যজ্ঞ',
      titleEn: 'Sacred Sankalpa & Fire Yajna',
      descBn: 'কামাখ্যা বা তারাপীঠ মহাশ্মশান পীঠে সংকল্প পূর্বক বিশেষ হোম আরম্ভ।',
      descEn: 'Sacred Tantra fire ritual & mantra japa commenced.',
    },
    {
      step: 4,
      titleBn: 'সিদ্ধ যন্ত্র ও সিদ্ধি শক্তি সঞ্চার',
      titleEn: 'Empowered Yantra Sanctification',
      descBn: 'নির্দিষ্ট সমস্যা সমাধানের জন্য সিদ্ধির শক্তি সঞ্চালিত হচ্ছে।',
      descEn: 'Channelling divine protective astral energies into the talisman.',
    },
    {
      step: 5,
      titleBn: 'ক্রিয়া সম্পন্ন ও স্থায়ী রক্ষা কবচ',
      titleEn: 'Ritual Completed & Shield Active',
      descBn: 'তন্ত্র ক্রিয়া সফলভাবে সম্পন্ন ও ফলাফল পর্যবেক্ষণ প্রক্রিয়াধীন।',
      descEn: 'Remedy successfully executed with lifelong spiritual protection.',
    },
  ];

  // Determine current active step (defaults to 2 if in_progress, 5 if completed, etc.)
  const currentStep = searchedOrder
    ? searchedOrder.trackingStep ||
      (searchedOrder.status === 'completed'
        ? 5
        : searchedOrder.status === 'in_progress'
        ? 3
        : searchedOrder.status === 'contacted'
        ? 2
        : 1)
    : 1;

  const isCompleted = searchedOrder?.status === 'completed' || currentStep === 5;
  const isCancelled = searchedOrder?.status === 'cancelled';

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#0e0812] border border-red-900/60 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-[0_0_50px_rgba(220,38,38,0.25)] relative text-zinc-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-black/50 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1.5 pb-3 border-b border-red-950/80">
          <div className="flex items-center justify-center gap-2 mb-1">
            <TridentLogo className="w-7 h-8 text-red-600" />
            <span className="font-cinzel font-bold text-sm tracking-widest text-red-600 uppercase">
              {settings.websiteName || 'KALAA JADU'}
            </span>
          </div>

          <h2 className="font-cinzel text-xl sm:text-2xl font-black text-white tracking-wider uppercase">
            {lang === 'bn' ? 'অর্ডার ও কাজের অগ্রগতি ট্র্যাক করুন' : 'Track Service Work Status'}
          </h2>
          <p className="text-xs text-zinc-400 font-bengali">
            {lang === 'bn'
              ? 'আপনার দেওয়া Unique Order ID (#ORD-2026-XXXX) বা ফোন নম্বর লিখে কাজের বর্তমান স্থিতি দেখুন।'
              : 'Enter your Unique Order ID or Phone number to check the live status of your sacred remedy.'}
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="space-y-3">
          <div className="relative">
            <Search className="w-5 h-5 text-red-500 absolute left-3.5 top-3.5" />
            <input
              type="text"
              required
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. #ORD-2026-1001 or +91 98765 43210"
              className="w-full pl-11 pr-28 py-3.5 rounded-2xl bg-black border border-red-950 text-zinc-100 text-sm font-mono placeholder:text-zinc-600 focus:outline-none focus:border-red-600 focus:shadow-[0_0_20px_rgba(220,38,38,0.3)] transition-all"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 px-5 rounded-xl glow-red-button text-white text-xs font-cinzel font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center"
            >
              {loading ? 'Searching...' : lang === 'bn' ? 'অনুসন্ধান' : 'Search'}
            </button>
          </div>
        </form>

        {/* Error Notification */}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-800 text-red-200 text-xs flex items-center gap-2.5 animate-in shake">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span className="font-bengali">{errorMsg}</span>
          </div>
        )}

        {/* Result Display */}
        {searchedOrder && (
          <div className="space-y-6 animate-in zoom-in-95 duration-200">
            {/* Order Card Overview */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#140b17] border border-red-950 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-red-950/80 border border-red-800 text-[11px] font-mono text-red-300 font-bold">
                    #{searchedOrder.orderId || searchedOrder.id}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-cinzel uppercase font-bold tracking-wider ${
                      isCompleted
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                        : isCancelled
                        ? 'bg-zinc-900 text-zinc-400 border border-zinc-700'
                        : 'bg-amber-950 text-amber-300 border border-amber-700 animate-pulse'
                    }`}
                  >
                    {isCompleted ? 'COMPLETED' : isCancelled ? 'CANCELLED' : 'WORK IN PROGRESS'}
                  </span>
                </div>

                <h3 className="font-bengali font-bold text-base sm:text-lg text-zinc-100 mt-2">
                  {searchedOrder.serviceName}
                </h3>
                <p className="text-xs text-zinc-400 font-bengali">
                  গ্রাহক: <span className="text-zinc-200 font-semibold">{searchedOrder.fullName}</span> • তারিখ: {new Date(searchedOrder.createdAt).toLocaleDateString()}
                </p>
              </div>

              {/* Action: Download Invoice */}
              <button
                type="button"
                onClick={() => generateInvoicePDF(searchedOrder, settings)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-red-950/80 border border-zinc-800 hover:border-red-700 text-zinc-200 hover:text-white text-xs font-semibold font-cinzel transition-all cursor-pointer shadow-md"
              >
                <Download className="w-3.5 h-3.5 text-red-400" />
                <span>Download Invoice PDF</span>
              </button>
            </div>

            {/* Selected Custom Options Display (Module 1 & 4) */}
            {searchedOrder.selectedOptionsSummary && (
              <div className="p-3.5 rounded-xl bg-black/60 border border-zinc-900 text-xs font-sans">
                <span className="text-zinc-400 block mb-1 font-cinzel text-[10px] uppercase font-bold text-red-400">
                  Client Configuration Options:
                </span>
                <p className="text-zinc-300 leading-relaxed font-bengali">
                  {searchedOrder.selectedOptionsSummary}
                </p>
              </div>
            )}

            {/* Sacred Progress Timeline */}
            <div className="space-y-3 pt-1">
              <h4 className="font-cinzel text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-red-500" />
                Live Sanctum Ritual Workflow
              </h4>

              <div className="space-y-3">
                {trackingSteps.map((st) => {
                  const isDone = currentStep >= st.step;
                  const isCurrent = currentStep === st.step;

                  return (
                    <div
                      key={st.step}
                      className={`p-3 rounded-xl border transition-all flex items-start gap-3.5 ${
                        isDone
                          ? 'bg-[#150a16] border-red-900/60 text-zinc-200'
                          : 'bg-black/40 border-zinc-900 text-zinc-600'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-mono font-bold mt-0.5 ${
                          isDone
                            ? 'bg-red-900 text-white shadow-[0_0_10px_rgba(220,38,38,0.5)]'
                            : 'bg-zinc-900 text-zinc-600'
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : st.step}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5
                            className={`font-bengali text-sm font-bold ${
                              isDone ? 'text-zinc-100' : 'text-zinc-500'
                            }`}
                          >
                            {lang === 'bn' ? st.titleBn : st.titleEn}
                          </h5>
                          {isCurrent && !isCompleted && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-red-950 text-red-400 border border-red-800">
                              Active Stage
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bengali text-zinc-400 mt-0.5 leading-relaxed">
                          {lang === 'bn' ? st.descBn : st.descEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tracking Notes from Guruji */}
            {searchedOrder.trackingNotes && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-red-950/40 via-black to-red-950/40 border border-red-900/50 space-y-1">
                <span className="text-[10px] font-cinzel text-red-400 font-bold uppercase tracking-wider block">
                  Guruji Sanctum Remarks:
                </span>
                <p className="text-xs font-bengali text-zinc-200 italic leading-relaxed">
                  “{searchedOrder.trackingNotes}”
                </p>
              </div>
            )}

            {/* Contact Guruji for Update */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${(settings.whatsappNumber || '').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                  `Hello Guruji, I am inquiring about the progress of my Order #${searchedOrder.orderId || searchedOrder.id} (${searchedOrder.serviceName}).`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-cinzel text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(16,185,129,0.4)]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Inquire on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setSearchedOrder(null)}
                className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold font-cinzel"
              >
                Track Another Order
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
