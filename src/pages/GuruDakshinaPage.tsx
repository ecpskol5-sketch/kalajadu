import React, { useState } from 'react';
import { ServiceItem, SiteSettings } from '../types';
import { api } from '../services/api';
import { generateInvoicePDF } from '../services/invoiceGenerator';
import { TridentLogo, WhatsAppIcon } from '../components/Icons';
import {
  CheckCircle2,
  Shield,
  ArrowLeft,
  Copy,
  Check,
  Sparkles,
  QrCode,
  User,
  Phone,
  FileText,
  Download,
} from 'lucide-react';

interface GuruDakshinaPageProps {
  settings: SiteSettings;
  services: ServiceItem[];
  lang: 'bn' | 'en';
  onNavigateHome: () => void;
}

export const GuruDakshinaPage: React.FC<GuruDakshinaPageProps> = ({
  settings,
  services,
  lang,
  onNavigateHome,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const svcParam = params.get('service') || params.get('svc');
      if (svcParam) {
        const found = services.find((s) => s.id === svcParam || s.slug === svcParam);
        if (found) return found.id;
      }
    } catch {}
    return services[0]?.id || '';
  });
  const [paymentMethod, setPaymentMethod] = useState('PhonePe');
  const [transactionId, setTransactionId] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<any>(null);

  const handleCopyAccounts = () => {
    navigator.clipboard.writeText(settings.paymentAccountDetails || '');
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !transactionId.trim()) {
      alert(lang === 'bn' ? 'অনুগ্রহ করে নাম, ফোন এবং ট্রানজাকশন আইডি লিখুন।' : 'Please fill all required fields.');
      return;
    }

    setLoading(true);
    const chosenService = services.find((s) => s.id === selectedServiceId);
    const serviceName = chosenService ? `${chosenService.titleBn} (${chosenService.titleEn})` : 'গুরুদক্ষিণা সেবা';

    try {
      const created = await api.submitRequest({
        fullName,
        phone,
        whatsapp: phone,
        email: '',
        serviceId: selectedServiceId,
        serviceName,
        problemCategory: 'গুরুদক্ষিণা ও সেবা',
        preferredTime: 'Immediate / দ্রুত',
        message: notes ? `[গুরুদক্ষিণা পরিশোধ] ${notes}` : '[গুরুদক্ষিণা পরিশোধ]',
        transactionId: transactionId.trim(),
        paymentMethod,
        paymentAmount: settings.guruDakshinaAmount || 151,
        paymentCurrency: settings.guruDakshinaCurrency || 'INR',
        paymentStatus: 'pending_verification',
        status: 'new',
      });

      setLoading(false);
      setSubmittedOrder(created);
    } catch {
      setLoading(false);
      alert('Failed to submit. Please try again.');
    }
  };

  const handleWhatsAppInstant = () => {
    const text = encodeURIComponent(
      `Hello KALAA JADU,\nI submitted Guru Dakshina payment.\nOrder ID: ${submittedOrder?.id || 'ORD-NEW'}\nName: ${fullName}\nPhone: ${phone}\nPayment Mode: ${paymentMethod}\nTransaction ID: ${transactionId}\nAmount: ${settings.guruDakshinaAmount || 151} ${settings.guruDakshinaCurrency || 'INR'}`
    );
    const cleanNum = (settings.whatsappNumber || '').replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#050306] text-zinc-100 flex flex-col font-sans py-12 px-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-950/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top back button */}
      <div className="max-w-3xl mx-auto w-full mb-6 flex items-center justify-between">
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-red-950/80 bg-black/60 text-xs text-zinc-300 hover:text-white hover:border-red-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'bn' ? 'হোমপেজে ফিরে যান' : 'Back to Website'}</span>
        </button>

        <div className="flex items-center gap-2">
          <TridentLogo className="w-6 h-7 text-red-600" />
          <span className="font-cinzel font-bold text-sm tracking-widest text-red-600 uppercase">
            KALAA JADU
          </span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto w-full bg-[#0d0811] border border-red-900/60 rounded-3xl p-6 sm:p-10 shadow-[0_0_50px_rgba(220,38,38,0.3)] relative z-10">
        
        {submittedOrder ? (
          /* Confirmation Screen with exact text */
          <div className="py-8 text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 rounded-full bg-emerald-950/60 border-2 border-emerald-600 flex items-center justify-center text-emerald-400 mx-auto shadow-[0_0_30px_rgba(16,185,129,0.5)]">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/70 border border-red-800/80 text-xs font-mono text-red-300">
                <Sparkles className="w-3.5 h-3.5 text-red-400" />
                <span>ORDER REF: #{submittedOrder.id}</span>
              </div>

              <h2 className="font-bengali text-2xl sm:text-3xl font-black text-zinc-100 tracking-wide leading-snug drop-shadow-md">
                “আপনার কাজটি খুবই তাড়াতাড়ি সম্পন্ন করা হবে।”
              </h2>

              <p className="font-cinzel text-xs text-zinc-400 uppercase tracking-widest">
                (Your work will be completed very soon.)
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#140b17] border border-red-950 text-xs font-sans text-left max-w-md mx-auto space-y-2">
              <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                <span className="text-zinc-400">Client:</span>
                <span className="font-bold text-zinc-200 font-bengali">{fullName}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                <span className="text-zinc-400">Guru Dakshina:</span>
                <span className="font-mono text-zinc-200">{settings.guruDakshinaAmount || 151} {settings.guruDakshinaCurrency || 'INR'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Transaction ID:</span>
                <span className="font-mono text-emerald-400 font-bold">{transactionId}</span>
              </div>
            </div>

            <div className="pt-2 max-w-md mx-auto space-y-3">
              <button
                type="button"
                onClick={() => generateInvoicePDF(submittedOrder, settings)}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-gradient-to-r from-red-950 via-[#250a14] to-red-950 border border-red-600/80 text-white font-cinzel text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.7)] cursor-pointer"
              >
                <Download className="w-4 h-4 text-red-400" />
                <span>{lang === 'bn' ? 'অফিসিয়াল ইনভয়েস ডাউনলোড করুন (PDF)' : 'Download Branded Invoice PDF'}</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppInstant}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-cinzel text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.5)] cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send TrxID to Guruji on WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={onNavigateHome}
                className="w-full py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold"
              >
                {lang === 'bn' ? 'হোমপেজে ফিরে যান' : 'Return to Website'}
              </button>
            </div>
          </div>
        ) : (
          /* Payment Form */
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center space-y-1 pb-4 border-b border-red-950/80">
              <span className="text-xs font-cinzel tracking-widest text-red-500 uppercase font-bold">
                TANTRA SADHANA • SACRED OFFERING
              </span>
              <h1 className="font-bengali text-2xl sm:text-3xl font-black text-white">
                গুরুদক্ষিণা (Guru Dakshina)
              </h1>
              <p className="font-bengali text-xs text-zinc-400">
                যেকোনো তান্ত্রিক ক্রিয়া ও সংকল্প সফলতার জন্য নির্ধারিত পবিত্র দক্ষিণা।
              </p>
            </div>

            {/* Fixed Amount Display Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-red-950/80 via-[#220914] to-red-950/80 border border-red-600/80 text-center shadow-[0_0_30px_rgba(220,38,38,0.35)]">
              <span className="text-xs font-cinzel text-red-300 uppercase tracking-widest block font-bold">
                FIXED AMOUNT • নির্ধারিত দক্ষিণা
              </span>
              <div className="text-3xl sm:text-4xl font-black font-mono text-white mt-1">
                {settings.guruDakshinaAmount || 151} <span className="text-red-400">{settings.guruDakshinaCurrency || 'INR'}</span>
              </div>
              <p className="font-bengali text-xs text-zinc-300 mt-2 max-w-lg mx-auto">
                {lang === 'bn' ? settings.paymentInstructionsBn : settings.paymentInstructionsEn}
              </p>
            </div>

            {/* QR Code and Accounts Section */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-[#130a16] p-5 rounded-2xl border border-red-950">
              <div className="sm:col-span-5 flex flex-col items-center text-center">
                <div className="p-2.5 rounded-2xl bg-white border-2 border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.4)] max-w-[190px] w-full">
                  <img
                    src={settings.guruDakshinaQrUrl || '/assets/images/guru_dakshina_qr_1790579690317.jpg'}
                    alt="Guru Dakshina Payment QR Code"
                    className="w-full aspect-square object-contain"
                  />
                </div>
                <span className="text-[10px] font-cinzel text-red-400 font-bold uppercase tracking-wider mt-2">
                  Scan QR With PhonePe / GPay / Paytm / UPI
                </span>
              </div>

              <div className="sm:col-span-7 space-y-3.5 text-xs font-sans">
                <div>
                  <span className="text-zinc-400 block mb-1 font-cinzel font-bold text-[11px] uppercase tracking-wider">
                    Official Payment Accounts:
                  </span>
                  <div className="p-3 rounded-xl bg-black/80 border border-zinc-800 text-zinc-200 font-mono text-[11px] leading-relaxed">
                    {settings.paymentAccountDetails || 'Google Pay / PhonePe / Paytm: 9876543210 | UPI ID: kalaajadu@upi | Cash Accepted'}
                    <button
                      type="button"
                      onClick={handleCopyAccounts}
                      className="mt-2 w-full py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedAccount ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedAccount ? 'Copied Accounts!' : 'Copy Payment Accounts'}</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1 font-bengali font-medium">
                    পেমেন্ট মেথড *
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPaymentMethod(val);
                      if (val === 'Cash' && !transactionId) {
                        setTransactionId('CASH');
                      } else if (transactionId === 'CASH' && val !== 'Cash') {
                        setTransactionId('');
                      }
                    }}
                    className="w-full p-2.5 rounded-lg bg-black border border-zinc-800 text-zinc-200 text-xs focus:border-red-600 font-bengali"
                  >
                    <option value="Cash">Cash (নগদ টাকা / Hand-to-Hand)</option>
                    <option value="PhonePe">PhonePe (ফোন পে)</option>
                    <option value="Google Pay">Google Pay (গুগল পে)</option>
                    <option value="Paytm">Paytm (পেটিএম)</option>
                    <option value="Another UPI">Another UPI (অন্যান্য ইউপিআই / BHIM)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Inputs: Name, Phone, Service, TrxID */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    আপনার পূর্ণ নাম *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="উদা: রাহুল বর্মন"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950 text-zinc-200 text-xs focus:border-red-600 font-bengali"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    ফোন নম্বর (হোয়াটসঅ্যাপ সহ) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950 text-zinc-200 text-xs focus:border-red-600 font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                  কাঙ্ক্ষিত তান্ত্রিক সেবা নির্বাচন করুন
                </label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950 text-zinc-200 text-xs focus:border-red-600 font-bengali"
                >
                  {services.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.titleBn} ({svc.titleEn})
                    </option>
                  ))}
                </select>
              </div>

              {/* Transaction ID Input */}
              <div className="p-4 rounded-xl bg-[#140b17] border border-red-700/80 space-y-2">
                <label className="block text-xs font-cinzel font-bold text-red-400 uppercase tracking-wider">
                  {paymentMethod === 'Cash' ? 'Cash Payment Reference / Slip (নগদ প্রদান রেফারেন্স) *' : 'Transaction ID (TrxID / UTR Number) *'}
                </label>
                <input
                  type="text"
                  required
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder={paymentMethod === 'Cash' ? 'e.g. CASH / Hand-to-Hand / Direct' : 'e.g. UPI Ref / UTR 32847291823'}
                  className="w-full p-3 rounded-lg bg-black border border-red-900 text-zinc-100 text-sm font-mono focus:outline-none focus:border-red-500 focus:shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                />
                <p className="text-[11px] text-zinc-400 font-bengali">
                  {paymentMethod === 'Cash' ? '*সরাসরি নগদ (Cash) প্রদানের ক্ষেত্রে "CASH" অথবা রসিদ নম্বর লিখুন।' : '*টাকা পাঠানোর পর প্রাপ্ত ট্রানজাকশন আইডিটি (TrxID) দিন।'}
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full glow-red-button py-4 rounded-xl text-white font-bengali font-bold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_30px_rgba(220,38,38,0.6)]"
            >
              {loading ? (
                <span>যাচাই ও সংরক্ষণ করা হচ্ছে...</span>
              ) : (
                <span>ট্রানজাকশন আইডি জমা দিন ও কাজ নিশ্চিত করুন →</span>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
