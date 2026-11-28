import React, { useState, useEffect } from 'react';
import { ServiceItem, TestimonialItem, SiteSettings } from './types';
import { api } from './services/api';
import { storageService } from './services/storageService';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustFeatures } from './components/TrustFeatures';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ProofCtaSection } from './components/ProofCtaSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AboutGurujiSection } from './components/AboutGurujiSection';
import { ContactSection } from './components/ContactSection';
import { ConsultationModal } from './components/ConsultationModal';
import { VideoModal } from './components/VideoModal';
import { LegalModal } from './components/LegalModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { GuruDakshinaPage } from './pages/GuruDakshinaPage';

export default function App() {
  // Routing state
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path === '/admin/login' || hash === '#/admin/login' || hash === '#admin/login') return '/admin/login';
    if (path === '/admin/dashboard' || path === '/admin' || hash === '#/admin/dashboard' || hash === '#admin') return '/admin/dashboard';
    if (path === '/guru-dakshina' || path === '/dakshina' || path === '/payment' || hash === '#/guru-dakshina' || hash === '#guru-dakshina') return '/guru-dakshina';
    return '/';
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [activeSection, setActiveSection] = useState<string>('home');

  // Public Data
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(storageService.getSettings());

  // Modals on public site
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [preSelectedConsultationService, setPreSelectedConsultationService] = useState<ServiceItem | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | 'disclaimer' | null>(null);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);

  // Sync route changes
  const navigate = (newRoute: string) => {
    try {
      window.history.pushState({}, '', newRoute);
    } catch {}
    setCurrentRoute(newRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Check auth session
  const verifyAuth = async () => {
    const isValid = await api.verifySession();
    setIsAdminAuthenticated(isValid);
    return isValid;
  };

  // Refresh public data from backend API
  const refreshPublicData = async () => {
    try {
      const [svcs, tests, sets] = await Promise.all([
        api.getServices(),
        api.getTestimonials(),
        api.getSettings(),
      ]);
      setServices(svcs);
      setTestimonials(tests);
      setSettings(sets);
    } catch {
      setServices(storageService.getServices());
      setTestimonials(storageService.getTestimonials());
      setSettings(storageService.getSettings());
    }
  };

  useEffect(() => {
    refreshPublicData();
    verifyAuth();

    // Listen to browser forward/back buttons
    const handlePopState = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/admin/login' || hash === '#admin/login') setCurrentRoute('/admin/login');
      else if (path === '/admin/dashboard' || path === '/admin' || hash === '#admin') setCurrentRoute('/admin/dashboard');
      else if (path === '/guru-dakshina' || path === '/dakshina' || path === '/payment' || hash === '#/guru-dakshina' || hash === '#guru-dakshina') setCurrentRoute('/guru-dakshina');
      else setCurrentRoute('/');
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);

    // Secret shortcut Ctrl+Shift+A for Admin Login
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        navigate('/admin/login');
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Handle Section Scrolling on public site
  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (currentRoute !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleOpenConsultationWithService = (service: ServiceItem) => {
    setPreSelectedConsultationService(service);
    setIsConsultationOpen(true);
  };

  const handleOpenGeneralWhatsApp = () => {
    const text = encodeURIComponent(
      settings?.whatsappDefaultMsg || 'Hello KALAA JADU, I want to consult Guruji.'
    );
    const cleanNum = (settings?.whatsappNumber || '').replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank');
  };

  // ==========================================
  // ROUTE 1: Dedicated Admin Login (/admin/login)
  // ==========================================
  if (currentRoute === '/admin/login') {
    return (
      <AdminLogin
        onLoginSuccess={async () => {
          setIsAdminAuthenticated(true);
          navigate('/admin/dashboard');
        }}
        onNavigateHome={() => navigate('/')}
      />
    );
  }

  // ==========================================
  // ROUTE 2: Dedicated Admin Dashboard (/admin/dashboard)
  // ==========================================
  if (currentRoute === '/admin/dashboard' || currentRoute === '/admin') {
    if (!isAdminAuthenticated) {
      return (
        <AdminLogin
          onLoginSuccess={async () => {
            setIsAdminAuthenticated(true);
            navigate('/admin/dashboard');
          }}
          onNavigateHome={() => navigate('/')}
        />
      );
    }

    return (
      <AdminDashboardPage
        onLogout={async () => {
          await api.logout();
          setIsAdminAuthenticated(false);
          navigate('/admin/login');
        }}
        onNavigateHome={() => navigate('/')}
        onDataChanged={refreshPublicData}
      />
    );
  }

  // ==========================================
  // ROUTE 3: Dedicated Guru Dakshina Payment Page (/guru-dakshina)
  // ==========================================
  if (currentRoute === '/guru-dakshina' || currentRoute === '/dakshina' || currentRoute === '/payment') {
    return (
      <GuruDakshinaPage
        settings={settings}
        services={services}
        lang={lang}
        onNavigateHome={() => navigate('/')}
      />
    );
  }

  // ==========================================
  // ROUTE 4: Public Website (/)
  // ==========================================
  return (
    <div className="min-h-screen bg-[#050406] text-zinc-100 flex flex-col font-sans selection:bg-red-800 selection:text-white">
      {/* Sticky Top Header */}
      <Header
        settings={settings}
        lang={lang}
        setLang={setLang}
        activeSection={activeSection}
        onNavigate={handleNavigateSection}
        onOpenConsultation={() => {
          setPreSelectedConsultationService(null);
          setIsConsultationOpen(true);
        }}
        onOpenAdmin={() => navigate(isAdminAuthenticated ? '/admin/dashboard' : '/admin/login')}
        onOpenTracking={() => setIsTrackingOpen(true)}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          settings={settings}
          lang={lang}
          onOpenConsultation={() => {
            setPreSelectedConsultationService(null);
            setIsConsultationOpen(true);
          }}
          onOpenVideo={() => setIsVideoOpen(true)}
          onOpenWhatsApp={handleOpenGeneralWhatsApp}
        />

        {/* 5 Trust Features */}
        <TrustFeatures settings={settings} lang={lang} />

        {/* Services Grid Section */}
        <ServicesSection
          services={services}
          lang={lang}
          onSelectService={(svc) => setSelectedService(svc)}
          onOpenConsultationWithService={handleOpenConsultationWithService}
        />

        {/* Proof / Large CTA Section */}
        <ProofCtaSection
          settings={settings}
          lang={lang}
          onOpenConsultation={() => {
            setPreSelectedConsultationService(null);
            setIsConsultationOpen(true);
          }}
        />

        {/* Testimonials Section */}
        <TestimonialsSection testimonials={testimonials} lang={lang} />

        {/* About Guruji Section */}
        <AboutGurujiSection
          settings={settings}
          lang={lang}
          onOpenConsultation={() => {
            setPreSelectedConsultationService(null);
            setIsConsultationOpen(true);
          }}
        />

        {/* Contact & Map Section */}
        <ContactSection settings={settings} lang={lang} />
      </main>

      {/* Footer */}
      <Footer
        settings={settings}
        lang={lang}
        onNavigate={handleNavigateSection}
        onOpenLegal={(type) => setLegalType(type)}
        onOpenAdmin={() => navigate(isAdminAuthenticated ? '/admin/dashboard' : '/admin/login')}
      />

      {/* Floating WhatsApp CTA */}
      <FloatingWhatsApp settings={settings} lang={lang} />

      {/* Modals */}
      <ServiceDetailModal
        service={selectedService}
        settings={settings}
        lang={lang}
        onClose={() => setSelectedService(null)}
        onBookConsultation={(svc) => handleOpenConsultationWithService(svc)}
      />

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        services={services}
        settings={settings}
        lang={lang}
        preSelectedService={preSelectedConsultationService}
      />

      {/* Order Status Tracking Modal (Module 4) */}
      <OrderTrackingModal
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
        settings={settings}
        lang={lang}
      />

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl={settings.videoUrl}
        lang={lang}
      />

      <LegalModal
        type={legalType}
        onClose={() => setLegalType(null)}
        lang={lang}
      />
    </div>
  );
}
