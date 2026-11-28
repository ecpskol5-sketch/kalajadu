import React, { useState } from 'react';
import { SiteSettings } from '../types';
import { TridentDivider, WhatsAppIcon } from './Icons';
import { api } from '../services/api';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

interface ContactSectionProps {
  settings: SiteSettings;
  lang: 'bn' | 'en';
}

export const ContactSection: React.FC<ContactSectionProps> = ({ settings, lang }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      alert(lang === 'bn' ? 'অনুগ্রহ করে নাম, ফোন এবং বার্তা লিখুন' : 'Please provide name, phone and message.');
      return;
    }
    setLoading(true);
    try {
      await api.submitMessage(formData);
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    } catch {
      setLoading(false);
      alert('Failed to send message. Please try again.');
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello KALAA JADU, I want to inquire about: ${formData.subject || 'Spiritual Consultation'}`
    );
    const cleanNum = settings.whatsappNumber.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-12">
        <TridentDivider title="CONTACT US" />
        <h2 className="font-bengali text-2xl sm:text-4xl font-bold text-zinc-100 tracking-wide mt-1">
          {lang === 'bn' ? 'সরাসরি যোগাযোগ ও ঠিকানা' : 'Direct Contact & Sanctum Address'}
        </h2>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-zinc-400 font-bengali mt-2">
          {lang === 'bn'
            ? 'আপনার জীবনের যেকোনো প্রতিকূলতায় আমাদের সাথে নির্ভয়ে যোগাযোগ করুন।'
            : 'Reach out to our spiritual consultation sanctum anytime with complete confidentiality.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info & Map (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-7 rounded-2xl bg-[#0d0910] border border-red-950/80 shadow-[0_4px_25px_rgba(0,0,0,0.6)] space-y-5">
            <h3 className="font-cinzel text-lg font-bold text-red-500 uppercase tracking-wider">
              {settings.websiteName}
            </h3>

            <div className="space-y-4 text-sm text-zinc-300 font-bengali">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-zinc-500 font-sans">Phone / Helpline</div>
                  <a href={`tel:${settings.phone}`} className="text-zinc-200 hover:text-red-400 font-medium font-sans">
                    {settings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-0.5">
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 font-sans">WhatsApp Direct</div>
                  <button
                    onClick={handleWhatsApp}
                    className="text-emerald-400 hover:text-emerald-300 font-medium font-sans underline cursor-pointer"
                  >
                    {settings.whatsappNumber} (Chat Now)
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-zinc-500 font-sans">Email Address</div>
                  <a href={`mailto:${settings.email}`} className="text-zinc-200 hover:text-red-400 font-medium font-sans">
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-zinc-500 font-sans">Sanctum & Ashram Address</div>
                  <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed">
                    {lang === 'bn' ? settings.addressBn : settings.addressEn}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-zinc-500 font-sans">Consultation Hours</div>
                  <p className="text-zinc-200 text-xs sm:text-sm">
                    {lang === 'bn' ? settings.workingHoursBn : settings.workingHoursEn}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-2xl overflow-hidden border border-red-950/80 shadow-[0_4px_25px_rgba(0,0,0,0.6)] bg-black h-60">
            <iframe
              src={settings.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="KALAA JADU Location"
            />
          </div>
        </div>

        {/* Contact Form (7 Cols) */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#0d0910] border border-red-950/80 shadow-[0_4px_25px_rgba(0,0,0,0.6)]">
          <h3 className="font-bengali text-xl sm:text-2xl font-bold text-white mb-2">
            {lang === 'bn' ? 'বার্তা পাঠান' : 'Send a Confidential Message'}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 font-bengali mb-6">
            {lang === 'bn'
              ? 'ফর্মটি পূরণ করুন; আমাদের সেবাদল অবিলম্বে আপনার সাথে যোগাযোগ করবে।'
              : 'Fill out the form below. Guruji’s sevadar team will respond promptly.'}
          </p>

          {submitted ? (
            <div className="p-8 text-center rounded-xl bg-red-950/30 border border-red-800/60 space-y-4 animate-in fade-in">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h4 className="font-bengali text-xl font-bold text-white">
                {lang === 'bn' ? 'আপনার বার্তা সফলভাবে গৃহীত হয়েছে!' : 'Message Received Successfully!'}
              </h4>
              <p className="font-bengali text-sm text-zinc-300 max-w-md mx-auto">
                {lang === 'bn'
                  ? 'আমাদের প্রতিনিধি অত্যন্ত গোপনীয়তার সাথে আপনার মোবাইল বা হোয়াটসঅ্যাপে যোগাযোগ করবেন।'
                  : 'Our representative will reach out to your provided phone number with complete discretion.'}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-3 px-5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-white"
              >
                {lang === 'bn' ? 'আরেকটি বার্তা পাঠান' : 'Send another message'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    {lang === 'bn' ? 'আপনার পূর্ণ নাম *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={lang === 'bn' ? 'উদা: রাহুল শর্মা' : 'e.g. Rahul Sharma'}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-bengali"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    {lang === 'bn' ? 'ফোন নম্বর (হোয়াটসঅ্যাপ সহ) *' : 'Phone / WhatsApp Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    {lang === 'bn' ? 'ইমেইল (ঐচ্ছিক)' : 'Email (Optional)'}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@mail.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                    {lang === 'bn' ? 'বিষয় / সেবার নাম' : 'Subject / Service'}
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={lang === 'bn' ? 'উদা: ভালোবাসা ফিরে পাওয়া / ব্যবসায় ক্ষতি' : 'e.g. Lost Love / Business Loss'}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-bengali"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5 font-bengali">
                  {lang === 'bn' ? 'আপনার সমস্যার বিস্তারিত বিবরণ *' : 'Your Problem Description *'}
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={lang === 'bn' ? 'আপনার সমস্যা সংক্ষেপে বর্ণনা করুন...' : 'Briefly describe your situation...'}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#140c16] border border-red-950/80 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-bengali"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full glow-red-button py-3.5 rounded-xl text-white font-bengali font-bold text-sm tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(220,38,38,0.5)]"
              >
                {loading ? (
                  <span>{lang === 'bn' ? 'পাঠানো হচ্ছে...' : 'Sending...'}</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{lang === 'bn' ? 'বার্তা পাঠান →' : 'Send Message →'}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
