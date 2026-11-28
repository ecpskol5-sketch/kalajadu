import React, { useState, useEffect } from 'react';
import { TridentLogo, WhatsAppIcon } from './Icons';
import { SiteSettings } from '../types';
import { Menu, X, Phone, Shield, Compass, Lock } from 'lucide-react';

interface HeaderProps {
  settings: SiteSettings;
  lang: 'bn' | 'en';
  setLang: (lang: 'bn' | 'en') => void;
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenConsultation: () => void;
  onOpenAdmin: () => void;
  onOpenTracking?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  lang,
  setLang,
  activeSection,
  onNavigate,
  onOpenConsultation,
  onOpenAdmin,
  onOpenTracking,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', labelBn: 'Home', labelEn: 'Home' },
    { id: 'services', labelBn: 'Services', labelEn: 'Services' },
    { id: 'about', labelBn: 'About Guruji', labelEn: 'About Guruji' },
    { id: 'testimonials', labelBn: 'Testimonials', labelEn: 'Testimonials' },
    { id: 'contact', labelBn: 'Contact', labelEn: 'Contact' },
  ];

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(settings.whatsappDefaultMsg || 'Hello KALAA JADU');
    const cleanNum = settings.whatsappNumber.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#08060a]/95 backdrop-blur-md border-b border-red-950/60 shadow-[0_4px_25px_rgba(0,0,0,0.8)] py-2.5'
          : 'bg-gradient-to-b from-[#08060a]/95 via-[#08060a]/70 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Lockup */}
        <div
          onClick={() => {
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center">
            {settings.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={settings.websiteName}
                className="w-10 h-12 object-contain bg-transparent filter drop-shadow-[0_0_12px_rgba(239,68,68,0.7)] transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <TridentLogo className="w-10 h-12 text-red-600 transition-transform duration-300 group-hover:scale-105" />
            )}
            <div className="absolute -inset-1 bg-red-600/20 rounded-full blur-md -z-10 group-hover:bg-red-600/40 transition-all pointer-events-none" />
          </div>
          <div className="flex flex-col">
            <span className="font-cinzel font-black text-2xl tracking-[0.18em] text-red-600 uppercase drop-shadow-[0_2px_10px_rgba(220,38,38,0.5)] group-hover:text-red-500 transition-colors">
              {settings.websiteName}
            </span>
            <span className="text-[10px] tracking-[0.22em] uppercase text-zinc-400 font-medium font-cinzel">
              {lang === 'bn' ? 'Tantra • Mantra • Black Magic Specialist' : settings.taglineEn}
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative font-cinzel text-sm tracking-wider transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-red-500 font-semibold'
                    : 'text-zinc-300 hover:text-red-400'
                }`}
              >
                {lang === 'bn' ? item.labelBn : item.labelEn}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent shadow-[0_0_8px_#ef4444]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Admin Portal Button */}
          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-950/80 text-zinc-300 hover:text-white hover:border-red-600 hover:bg-red-950/50 hover:shadow-[0_0_15px_rgba(220,38,38,0.4)] transition-all font-medium text-xs tracking-wider uppercase font-cinzel cursor-pointer"
              title="Admin Login"
            >
              <Lock className="w-3.5 h-3.5 text-red-500" />
              <span>Admin</span>
            </button>
          )}

          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className="px-2.5 py-1 text-xs font-semibold rounded border border-red-950/80 bg-black/40 text-zinc-300 hover:border-red-600/60 hover:text-red-400 transition-colors"
            title="Switch Language"
          >
            {lang === 'bn' ? 'EN' : 'বাং'}
          </button>

          {/* Track Work Status (Module 4) */}
          {onOpenTracking && (
            <button
              onClick={onOpenTracking}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-red-900/80 bg-[#160a16] text-zinc-200 hover:text-white hover:border-red-600 hover:shadow-[0_0_15px_rgba(220,38,38,0.4)] transition-all font-medium text-xs tracking-wider uppercase font-cinzel cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-red-400" />
              <span>{lang === 'bn' ? 'অর্ডার ট্র্যাক' : 'Track Order'}</span>
            </button>
          )}

          {/* WhatsApp Direct Chat Button */}
          <button
            onClick={handleWhatsAppClick}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-600/80 bg-gradient-to-r from-[#180a0d] to-[#250c11] text-red-400 hover:text-white hover:border-red-500 hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all font-medium text-xs tracking-wider uppercase font-cinzel cursor-pointer group"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span>{lang === 'bn' ? 'Chat Now' : 'Chat Now'}</span>
          </button>
        </div>

        {/* Mobile Hamburger & Lang Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className="px-2 py-0.5 text-xs rounded border border-red-900 bg-black/60 text-zinc-300"
          >
            {lang === 'bn' ? 'EN' : 'বাং'}
          </button>
          <button
            onClick={handleWhatsAppClick}
            className="p-1.5 rounded-full bg-red-950/80 border border-red-700/60 text-emerald-400"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-300 hover:text-red-500 focus:outline-none"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c090e]/98 border-b border-red-900/60 px-6 py-6 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left font-cinzel text-base tracking-wider py-1.5 ${
                  activeSection === item.id ? 'text-red-500 font-semibold pl-2 border-l-2 border-red-600' : 'text-zinc-300 hover:text-red-400'
                }`}
              >
                {lang === 'bn' ? item.labelBn : item.labelEn}
              </button>
            ))}

            <div className="pt-4 border-t border-zinc-800/80 flex flex-col gap-3">
              {onOpenTracking && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenTracking();
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#160a16] border border-red-900/80 text-zinc-200 font-bold text-sm text-center tracking-wide flex items-center justify-center gap-2"
                >
                  <Compass className="w-4 h-4 text-red-400" />
                  <span>{lang === 'bn' ? 'অর্ডার ট্র্যাক করুন →' : 'Track Work Status →'}</span>
                </button>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full glow-red-button py-2.5 rounded text-white font-medium text-sm text-center tracking-wide"
              >
                {lang === 'bn' ? 'এখনই যোগাযোগ করুন →' : 'Book Consultation →'}
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleWhatsAppClick();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded bg-emerald-950/60 border border-emerald-700/60 text-emerald-300 text-sm font-medium"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Chat Now</span>
              </button>

              {onOpenAdmin && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdmin();
                  }}
                  className="w-full py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white font-cinzel text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Lock className="w-3.5 h-3.5 text-red-500" />
                  <span>Admin Login</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
