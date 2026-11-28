import React, { useState } from 'react';
import { ServiceItem, SiteSettings } from '../types';
import { api } from '../services/api';
import { generateInvoicePDF } from '../services/invoiceGenerator';
import { WhatsAppIcon } from './Icons';
import {
  X,
  CheckCircle2,
  Shield,
  UploadCloud,
  Clock,
  User,
  Phone,
  Mail,
  FileText,
  CreditCard,
  QrCode,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Download,
  Sliders,
  Flame,
  Package,
} from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  services: ServiceItem[];
  settings: SiteSettings;
  lang: 'bn' | 'en';
  preSelectedService?: ServiceItem | null;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  services,
  settings,
  lang,
  preSelectedService,
}) => {
  if (!isOpen) return null;

  // Step management: 'details' -> 'dakshina_payment' -> 'completed'
  const [step, setStep] = useState<'details' | 'dakshina_payment' | 'completed'>('details');

  // Client Details
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState(
    preSelectedService?.id || services[0]?.id || ''
  );
  const [problemCategory, setProblemCategory] = useState('প্রেম ও দাম্পত্য');
  const [preferredTime, setPreferredTime] = useState('Anytime / যেকোনো সময়');
  const [message, setMessage] = useState('');
  const [fileName, setFileName] = useState('');

  // Service Customization Options (Module 1)
  const [ritualIntensity, setRitualIntensity] = useState('Urgent Intensive Kamakhya Ritual (২৪-৪৮ ঘণ্টার বিশেষ ক্রিয়া)');
  const [targetFocus, setTargetFocus] = useState('দ্রুত সমস্যার স্থায়ী নিরসন ও ভুল বোঝাবুঝি মোচন');
  const [deliveryMode, setDeliveryMode] = useState('গোপন হোয়াটসঅ্যাপ ভয়েস নোট ও টেক্সট রিপোর্ট');
  const [sacredKawach, setSacredKawach] = useState('ডিজিটাল তন্ত্রযন্ত্র ও যজ্ঞ ভিডিও প্রমাণ');

  // Payment Details
  const [transactionId, setTransactionId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('PhonePe');
  const [senderNumber, setSenderNumber] = useState('');
  const [copiedAccount, setCopiedAccount] = useState(false);

  // Submission result
  const [submittedRequest, setSubmittedRequest] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Proceed from Details to Dakshina
  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !message.trim()) {
      alert(lang === 'bn' ? 'অনুগ্রহ করে নাম, ফোন এবং সমস্যার বিবরণ লিখুন।' : 'Please fill all required fields.');
      return;
    }
    setStep('dakshina_payment');
  };

  // Final Submit
  const handleFinalSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!transactionId.trim()) {
      alert(lang === 'bn' ? 'অনুগ্রহ করে আপনার ট্রানজাকশন আইডি (Transaction ID) লিখুন।' : 'Please enter your Transaction ID.');
      return;
    }

    setLoading(true);
    const chosenService = services.find((s) => s.id === selectedServiceId);
    const serviceName = chosenService ? `${chosenService.titleBn} (${chosenService.titleEn})` : 'General Tantra';
    const selectedOptionsSummary = `তীব্রতা: ${ritualIntensity} | সংকল্প: ${targetFocus} | মাধ্যম: ${deliveryMode} | সুরক্ষা: ${sacredKawach}`;

    try {
      const created = await api.submitRequest({
        fullName,
        phone,
        whatsapp: whatsapp || phone,
        email,
        serviceId: selectedServiceId,
        serviceName,
        problemCategory,
        preferredTime,
        message: fileName ? `${message} [সংযুক্ত ফাইল: ${fileName}]` : message,
        selectedOptions: {
          ritualIntensity,
          targetFocus,
          deliveryMode,
          sacredKawach,
        },
        selectedOptionsSummary,
        transactionId: transactionId.trim(),
        paymentMethod,
        paymentAmount: settings.guruDakshinaAmount || 151,
        paymentCurrency: settings.guruDakshinaCurrency || 'INR',
        paymentStatus: 'pending_verification',
        status: 'new',
      });

      setLoading(false);
      setSubmittedRequest(created);
      setStep('completed');
    } catch (err) {
      setLoading(false);
      alert('Failed to submit consultation request. Please try again.');
    }
  };

  const handleCopyAccounts = () => {
    navigator.clipboard.writeText(settings.paymentAccountDetails || '');
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  const handleWhatsAppInstant = () => {
    const chosenService = services.find((s) => s.id === selectedServiceId);
    const serviceTitle = chosenService ? chosenService.titleBn : 'তন্ত্র সেবা';
    const text = encodeURIComponent(
      `Hello KALAA JADU,\nI completed Guru Dakshina payment.\nOrder ID: ${submittedRequest?.id || 'ORD-NEW'}\nName: ${fullName}\nPhone: ${phone}\nService: ${serviceTitle}\nTransaction ID: ${transactionId}\nPayment Mode: ${paymentMethod}\nAmount: ${settings.guruDakshinaAmount || 151} ${settings.guruDakshinaCurrency || 'INR'}`
    );
    const cleanNum = (settings.whatsappNumber || '').replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0d0910] border border-red-900/60 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.35)] overflow-hidden my-6">
        
        {/* Header Bar */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#170a0e] via-[#240a11] to-[#12080e] border-b border-red-900/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
            <h3 className="font-bengali text-lg sm:text-xl font-bold text-white tracking-wide">
              {step === 'details' && (lang === 'bn' ? '১. গোপন তান্ত্রিক পরামর্শ আবেদন' : 'Step 1: Client Information')}
              {step === 'dakshina_payment' && (lang === 'bn' ? '২. গুরুদক্ষিণা (Guru Dakshina Payment)' : 'Step 2: Guru Dakshina Payment')}
              {step === 'completed' && (lang === 'bn' ? 'অনুরোধ গৃহীত হয়েছে' : 'Order Confirmation')}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/50 hover:bg-red-950 text-zinc-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Tracker */}
        <div className="px-6 pt-3 pb-2 bg-[#09060b] border-b border-zinc-900 flex items-center justify-between text-xs font-cinzel">
          <div className={`flex items-center gap-1.5 ${step === 'details' ? 'text-red-400 font-bold' : 'text-zinc-500'}`}>
            <span className="w-5 h-5 rounded-full bg-red-950 border border-red-800 flex items-center justify-center text-[10px]">1</span>
            <span>{lang === 'bn' ? 'তথ্য ও সমস্যা' : 'Information'}</span>
          </div>
          <div className="h-[1px] flex-1 bg-zinc-800 mx-3" />
          <div className={`flex items-center gap-1.5 ${step === 'dakshina_payment' ? 'text-red-400 font-bold' : step === 'completed' ? 'text-emerald-400' : 'text-zinc-500'}`}>
            <span className="w-5 h-5 rounded-full bg-red-950 border border-red-800 flex items-center justify-center text-[10px]">2</span>
            <span>{lang === 'bn' ? 'গুরুদক্ষিণা (QR)' : 'Guru Dakshina'}</span>
          </div>
          <div className="h-[1px] flex-1 bg-zinc-800 mx-3" />
          <div className={`flex items-center gap-1.5 ${step === 'completed' ? 'text-emerald-400 font-bold' : 'text-zinc-500'}`}>
            <span className="w-5 h-5 rounded-full bg-emerald-950 border border-emerald-800 flex items-center justify-center text-[10px]">3</span>
            <span>{lang === 'bn' ? 'নিশ্চিতকরণ' : 'Complete'}</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          
          {/* STEP 1: CLIENT DETAILS FORM */}
          {step === 'details' && (
            <form onSubmit={handleProceedToPayment} className="space-y-4">
              {/* Privacy badge */}
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-red-950/30 border border-red-900/40 text-xs text-zinc-300">
                <Shield className="w-4 h-4 text-red-500 shrink-0" />
                <span>
                  {lang === 'bn'
                    ? '১০০% গোপনীয়তা রক্ষিত হবে। আপনার পরিচয় কখনোই বাইরে প্রকাশ করা হবে না।'
                    : '100% Confidentiality Guaranteed. We safeguard your identity with sacred vows.'}
                </span>
              </div>

              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    {lang === 'bn' ? 'আপনার পূর্ণ নাম *' : 'Full Name *'}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={lang === 'bn' ? 'উদা: অমিত চক্রবর্তী' : 'e.g. Amit Chakraborty'}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-bengali"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    {lang === 'bn' ? 'ফোন নম্বর *' : 'Phone Number *'}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: WhatsApp & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    {lang === 'bn' ? 'হোয়াটসঅ্যাপ নম্বর' : 'WhatsApp Number (if different)'}
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-3">
                      <WhatsAppIcon className="w-4 h-4 text-emerald-500" />
                    </div>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder={phone || '+91 XXXXX XXXXX'}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    {lang === 'bn' ? 'ইমেইল (ঐচ্ছিক)' : 'Email (Optional)'}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="user@example.com"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Service Selection & Preferred Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    {lang === 'bn' ? 'কাঙ্ক্ষিত সেবা *' : 'Desired Service *'}
                  </label>
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-bengali"
                  >
                    {services.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {lang === 'bn' ? svc.titleBn : svc.titleEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    {lang === 'bn' ? 'পরামর্শের সুবিধাজনক সময়' : 'Preferred Contact Time'}
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-bengali"
                    >
                      <option value="Anytime / যেকোনো সময়">Anytime / যেকোনো সময়</option>
                      <option value="Morning (9 AM - 12 PM)">Morning (সকাল ৯টা - দুপুর ১২টা)</option>
                      <option value="Afternoon (12 PM - 4 PM)">Afternoon (দুপুর ১২টা - বিকেল ৪টা)</option>
                      <option value="Evening (5 PM - 9 PM)">Evening (সন্ধ্যা ৫টা - রাত ৯টা)</option>
                      <option value="Night (9 PM - 11 PM)">Night (রাত ৯টা - রাত ১১টা)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 4: Problem Description */}
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                  {lang === 'bn' ? 'আপনার সমস্যার বিস্তারিত বিবরণ *' : 'Problem Description *'}
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'সমস্যার সূত্রপাত কবে থেকে? কী কী জটিলতা হচ্ছে? বিস্তারিত লিখুন...'
                      : 'When did this start? What specific symptoms or obstacles are you facing? Describe openly...'
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-bengali"
                />
              </div>

              {/* MODULE 1: DYNAMIC SERVICE CUSTOMIZATION (Multi-Option Configuration) */}
              <div className="p-4 rounded-2xl bg-black/60 border border-red-950/80 space-y-4">
                <div className="flex items-center gap-2 border-b border-red-950 pb-2">
                  <Sliders className="w-4 h-4 text-red-500" />
                  <span className="font-cinzel text-xs font-bold text-red-400 uppercase tracking-wider">
                    {lang === 'bn' ? 'সেবা কাস্টমাইজেশন ও পছন্দ নির্ধারণ' : 'Custom Service Options & Preferences'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {/* Option 1: Ritual Urgency & Intensity */}
                  <div>
                    <label className="block text-zinc-300 mb-1 font-bengali font-medium">
                      ১. তন্ত্র ক্রিয়ার তীব্রতা ও সমাধান সময় *
                    </label>
                    <select
                      value={ritualIntensity}
                      onChange={(e) => setRitualIntensity(e.target.value)}
                      className="w-full p-2 rounded-lg bg-[#140c16] border border-zinc-800 text-zinc-200 text-xs font-bengali focus:border-red-600"
                    >
                      <option value="Urgent Intensive Kamakhya Ritual (২৪-৪৮ ঘণ্টার বিশেষ ক্রিয়া)">
                        তীব্র কামাখ্যা হোম যজ্ঞ (২৪-৪৮ ঘণ্টার জরুরি ক্রিয়া)
                      </option>
                      <option value="Standard Shabar Sadhana (৩-৭ কার্যদিবসে সমাধান)">
                        সাধারণ শবর ক্রিয়া (৩-৭ কার্যদিবসে সমাধান)
                      </option>
                      <option value="Lifetime Astral Shield (আজীবন স্থায়ী সুরক্ষাকবচ বিধান)">
                        আজীবন স্থায়ী সুরক্ষাকবচ ও নিশ্ছিদ্র নিরাপত্তা বলয়
                      </option>
                    </select>
                  </div>

                  {/* Option 2: Focus Objective */}
                  <div>
                    <label className="block text-zinc-300 mb-1 font-bengali font-medium">
                      ২. সুনির্দিষ্ট সংকল্পের লক্ষ্য *
                    </label>
                    <select
                      value={targetFocus}
                      onChange={(e) => setTargetFocus(e.target.value)}
                      className="w-full p-2 rounded-lg bg-[#140c16] border border-zinc-800 text-zinc-200 text-xs font-bengali focus:border-red-600"
                    >
                      <option value="দ্রুত সমস্যার স্থায়ী নিরসন ও ভুল বোঝাবুঝি মোচন">
                        দ্রুত সমস্যার স্থায়ী নিরসন ও ভুল বোঝাবুঝি মোচন
                      </option>
                      <option value="তৃতীয় ব্যক্তির অশুভ চক্রান্ত ও কুদৃষ্টি বিনাশ">
                        তৃতীয় ব্যক্তির অশুভ চক্রান্ত ও কুদৃষ্টি বিনাশ
                      </option>
                      <option value="আকর্ষণ, মন জয় ও আজীবন বিশ্বস্ততা বৃদ্ধি">
                        আকর্ষণ, মন জয় ও আজীবন বিশ্বস্ততা বৃদ্ধি
                      </option>
                      <option value="ব্যবসা, চাকরি ও আর্থিক বন্ধন মুক্তি">
                        ব্যবসা, চাকরি ও আর্থিক বন্ধন মুক্তি
                      </option>
                    </select>
                  </div>

                  {/* Option 3: Delivery Mode */}
                  <div>
                    <label className="block text-zinc-300 mb-1 font-bengali font-medium">
                      ৩. গোপন যোগাযোগের মাধ্যম *
                    </label>
                    <select
                      value={deliveryMode}
                      onChange={(e) => setDeliveryMode(e.target.value)}
                      className="w-full p-2 rounded-lg bg-[#140c16] border border-zinc-800 text-zinc-200 text-xs font-bengali focus:border-red-600"
                    >
                      <option value="গোপন হোয়াটসঅ্যাপ ভয়েস নোট ও টেক্সট রিপোর্ট">
                        গোপন হোয়াটসঅ্যাপ ভয়েস নোট ও টেক্সট রিপোর্ট
                      </option>
                      <option value="গোপন টেলিফোনিক পরামর্শ ও দিকনির্দেশনা">
                        গোপন টেলিফোনিক পরামর্শ ও দিকনির্দেশনা
                      </option>
                      <option value="১০০% নীরব রিপোর্ট (কোনো কল নয়, সরাসরি ফলাফল)">
                        ১০০% নীরব রিপোর্ট (কোনো কল নয়, সরাসরি ফলাফল)
                      </option>
                    </select>
                  </div>

                  {/* Option 4: Sacred Kawach / Talisman */}
                  <div>
                    <label className="block text-zinc-300 mb-1 font-bengali font-medium">
                      ৪. পবিত্র যন্ত্র / সুরক্ষাকবচ *
                    </label>
                    <select
                      value={sacredKawach}
                      onChange={(e) => setSacredKawach(e.target.value)}
                      className="w-full p-2 rounded-lg bg-[#140c16] border border-zinc-800 text-zinc-200 text-xs font-bengali focus:border-red-600"
                    >
                      <option value="ডিজিটাল তন্ত্রযন্ত্র ও যজ্ঞ ভিডিও প্রমাণ">
                        ডিজিটাল তন্ত্রযন্ত্র ও যজ্ঞ ভিডিও প্রমাণ
                      </option>
                      <option value="সিদ্ধ কামাখ্যা কবচ হোম ডেলিভারি (কুরিয়ার মারফত)">
                        সিদ্ধ কামাখ্যা কবচ হোম ডেলিভারি (কুরিয়ার মারফত)
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* ORDER SUMMARY BEFORE CHECKOUT (Module 1 Requirement) */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-red-950/40 via-[#150b18] to-red-950/40 border border-red-900/60 text-xs space-y-2">
                <div className="flex items-center justify-between border-b border-red-950/80 pb-1.5">
                  <span className="font-cinzel text-red-400 font-bold uppercase tracking-wider">Order Configuration Summary</span>
                  <span className="font-mono text-zinc-400 text-[11px]">Auto-Calculated</span>
                </div>
                <div className="space-y-1 text-zinc-300 font-bengali">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">নির্বাচিত সেবা:</span>
                    <span className="font-bold text-zinc-200">
                      {services.find((s) => s.id === selectedServiceId)?.titleBn || 'তান্ত্রিক সেবা'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">নির্ধারিত দক্ষিণা ফি:</span>
                    <span className="font-mono font-bold text-red-400">
                      {settings.guruDakshinaAmount || 151} {settings.guruDakshinaCurrency || 'INR'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Proceed to Payment Step */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full glow-red-button py-3.5 rounded-xl text-white font-bengali font-bold text-sm tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(220,38,38,0.5)]"
                >
                  <span>{lang === 'bn' ? 'পরবর্তী ধাপ: গুরুদক্ষিণা পরিশোধ (১৫১ ₹) →' : 'Proceed to Guru Dakshina (151 ₹) →'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: GURU DAKSHINA QR PAYMENT (Specific FRD Workflow) */}
          {step === 'dakshina_payment' && (
            <form onSubmit={handleFinalSubmitPayment} className="space-y-5 animate-in fade-in duration-200">
              {/* Header Box with Fixed 151 Amount */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-red-950/70 via-[#1f0a14] to-red-950/70 border border-red-700/80 text-center shadow-[0_0_25px_rgba(220,38,38,0.3)]">
                <span className="text-[11px] font-cinzel text-red-300 uppercase tracking-widest block font-bold">
                  SACRED OFFERING • গুরুদক্ষিণা
                </span>
                <h4 className="font-bengali text-xl sm:text-2xl font-bold text-white mt-0.5">
                  নির্ধারিত গুরুদক্ষিণা:{' '}
                  <span className="text-red-400 font-black text-2xl sm:text-3xl font-mono">
                    {settings.guruDakshinaAmount || 151} {settings.guruDakshinaCurrency || 'INR'}
                  </span>
                </h4>
                <p className="font-bengali text-xs text-zinc-300 mt-1 max-w-lg mx-auto">
                  {lang === 'bn' ? settings.paymentInstructionsBn : settings.paymentInstructionsEn}
                </p>
              </div>

              {/* QR Code + Account Numbers Display */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-[#130a16] p-4 sm:p-5 rounded-2xl border border-red-950">
                {/* Dynamic QR Code */}
                <div className="sm:col-span-5 flex flex-col items-center text-center">
                  <div className="p-2.5 rounded-2xl bg-white border-2 border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.4)] max-w-[190px] w-full">
                    <img
                      src={settings.guruDakshinaQrUrl || '/assets/images/guru_dakshina_qr_1790579690317.jpg'}
                      alt="Guru Dakshina QR Code"
                      className="w-full aspect-square object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-cinzel text-red-400 font-bold uppercase tracking-wider mt-2">
                    Scan With PhonePe, Google Pay, Paytm or UPI
                  </span>
                </div>

                {/* Account Details & Methods */}
                <div className="sm:col-span-7 space-y-3.5 text-xs font-sans">
                  <div>
                    <span className="text-zinc-400 block mb-1 font-cinzel font-bold text-[11px] uppercase tracking-wider">
                      Official Payment Accounts:
                    </span>
                    <div className="p-3 rounded-xl bg-black/80 border border-zinc-800 text-zinc-200 font-mono text-[11px] leading-relaxed relative group">
                      {settings.paymentAccountDetails || 'Google Pay / PhonePe / Paytm: 9876543210 | UPI ID: kalaajadu@upi | Cash Accepted'}
                      <button
                        type="button"
                        onClick={handleCopyAccounts}
                        className="mt-2 w-full py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedAccount ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedAccount ? 'Copied Account Details!' : 'Copy Payment Accounts'}</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-zinc-300 block mb-1 font-bengali font-medium">
                      পেমেন্ট মেথড নির্বাচন করুন *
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

              {/* Transaction ID Input (Mandatory) */}
              <div className="p-4 rounded-xl bg-[#140b17] border border-red-800/80 space-y-2">
                <label className="block text-xs font-cinzel font-bold text-red-400 uppercase tracking-wider">
                  {paymentMethod === 'Cash' ? 'Cash Payment Note / Slip (নগদ প্রদান রেফারেন্স) *' : 'Transaction ID / TrxID / UTR Number *'}
                </label>
                <input
                  type="text"
                  required
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder={paymentMethod === 'Cash' ? 'e.g. CASH / Hand-to-Hand / Direct' : 'e.g. UPI Reference 32847291823 or UTR Number'}
                  className="w-full p-3 rounded-lg bg-black border border-red-900 text-zinc-100 text-sm font-mono focus:outline-none focus:border-red-500 focus:shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                />
                <p className="text-[11px] text-zinc-400 font-bengali">
                  {paymentMethod === 'Cash' ? '*সরাসরি নগদ (Cash) প্রদানের ক্ষেত্রে "CASH" অথবা রসিদ নম্বর লিখুন।' : '*টাকা পাঠানোর পর প্রাপ্ত ট্রানজাকশন আইডিটি (TrxID / UTR) নির্ভুলভাবে এখানে দিন।'}
                </p>
              </div>

              {/* Navigation Actions */}
              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'আগের ধাপে ফিরুন' : 'Back'}</span>
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="glow-red-button px-6 sm:px-8 py-3 rounded-xl text-white font-bengali font-bold text-sm tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(220,38,38,0.6)]"
                >
                  {loading ? (
                    <span>যাচাই ও সংরক্ষণ হচ্ছে...</span>
                  ) : (
                    <>
                      <span>জমা দিন ও নিশ্চিত করুন →</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: EXACT CONFIRMATION MESSAGE (Section 3 of User Prompt) */}
          {step === 'completed' && submittedRequest && (
            <div className="py-6 text-center space-y-6 animate-in zoom-in-95 duration-200">
              
              {/* Sacred Confirmation Icon */}
              <div className="w-20 h-20 rounded-full bg-emerald-950/60 border-2 border-emerald-600 flex items-center justify-center text-emerald-400 mx-auto shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              {/* Exact Required Confirmation Message */}
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/70 border border-red-800/80 text-xs font-mono text-red-300">
                  <Sparkles className="w-3.5 h-3.5 text-red-400" />
                  <span>ORDER REF: #{submittedRequest.id}</span>
                </div>

                <h3 className="font-bengali text-2xl sm:text-3xl font-black text-zinc-100 tracking-wide leading-snug drop-shadow-md">
                  “আপনার কাজটি খুবই তাড়াতাড়ি সম্পন্ন করা হবে।”
                </h3>

                <p className="font-cinzel text-xs text-zinc-400 uppercase tracking-widest">
                  (Your work will be completed very soon.)
                </p>
              </div>

              {/* Order & Payment Summary Card */}
              <div className="p-4 rounded-xl bg-[#140b17] border border-red-950 text-xs font-sans text-left max-w-md mx-auto space-y-2">
                <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                  <span className="text-zinc-400">Client Name:</span>
                  <span className="font-bold text-zinc-200 font-bengali">{fullName}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                  <span className="text-zinc-400">Service:</span>
                  <span className="font-bold text-red-400 font-bengali">{submittedRequest.serviceName}</span>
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

              {/* Action Buttons: WhatsApp & Download Invoice (Module 3 Requirement) */}
              <div className="pt-2 max-w-md mx-auto space-y-3">
                <button
                  type="button"
                  onClick={() => generateInvoicePDF(submittedRequest, settings)}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-gradient-to-r from-red-950 via-[#260914] to-red-950 border border-red-600/80 text-white font-cinzel text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.7)] cursor-pointer"
                >
                  <Download className="w-4 h-4 text-red-400" />
                  <span>{lang === 'bn' ? 'অফিসিয়াল ইনভয়েস ডাউনলোড করুন (PDF)' : 'Download Official Invoice PDF'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppInstant}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-cinzel text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.5)] cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Send Transaction ID to WhatsApp Guruji</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold"
                >
                  {lang === 'bn' ? 'হোমপেজে ফিরে যান' : 'Return to Website'}
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
