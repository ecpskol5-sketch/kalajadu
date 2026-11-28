import {
  ServiceItem,
  TestimonialItem,
  ConsultationRequest,
  ContactMessage,
  SiteSettings
} from '../types';
import {
  initialServices,
  initialTestimonials,
  initialSiteSettings,
  initialConsultations,
  initialMessages
} from '../data/initialData';

const STORAGE_KEYS = {
  SERVICES: 'kalaajadu_services_v1',
  TESTIMONIALS: 'kalaajadu_testimonials_v1',
  SETTINGS: 'kalaajadu_settings_v1',
  CONSULTATIONS: 'kalaajadu_consultations_v1',
  MESSAGES: 'kalaajadu_messages_v1',
  ADMIN_AUTH: 'kalaajadu_admin_session_v1',
};

export const storageService = {
  // Services
  getServices: (): ServiceItem[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SERVICES);
      return data ? JSON.parse(data) : initialServices;
    } catch {
      return initialServices;
    }
  },

  saveServices: (services: ServiceItem[]) => {
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
  },

  // Testimonials
  getTestimonials: (): TestimonialItem[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TESTIMONIALS);
      return data ? JSON.parse(data) : initialTestimonials;
    } catch {
      return initialTestimonials;
    }
  },

  saveTestimonials: (testimonials: TestimonialItem[]) => {
    localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(testimonials));
  },

  // Site Settings
  getSettings: (): SiteSettings => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? { ...initialSiteSettings, ...JSON.parse(data) } : initialSiteSettings;
    } catch {
      return initialSiteSettings;
    }
  },

  saveSettings: (settings: SiteSettings) => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  // Consultations
  getConsultations: (): ConsultationRequest[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONSULTATIONS);
      return data ? JSON.parse(data) : initialConsultations;
    } catch {
      return initialConsultations;
    }
  },

  addConsultation: (req: Omit<ConsultationRequest, 'id' | 'createdAt' | 'status'>): ConsultationRequest => {
    const all = storageService.getConsultations();
    const newReq: ConsultationRequest = {
      ...req,
      id: `req-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    const updated = [newReq, ...all];
    localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(updated));
    return newReq;
  },

  updateConsultationStatus: (id: string, status: ConsultationRequest['status'], notes?: string) => {
    const all = storageService.getConsultations();
    const updated = all.map(c => (c.id === id ? { ...c, status, notes: notes ?? c.notes } : c));
    localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(updated));
    return updated;
  },

  deleteConsultation: (id: string) => {
    const all = storageService.getConsultations();
    const updated = all.filter(c => c.id !== id);
    localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(updated));
    return updated;
  },

  // Contact Messages
  getMessages: (): ContactMessage[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
      return data ? JSON.parse(data) : initialMessages;
    } catch {
      return initialMessages;
    }
  },

  addMessage: (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>): ContactMessage => {
    const all = storageService.getMessages();
    const newMsg: ContactMessage = {
      ...msg,
      id: `msg-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
      status: 'unread',
    };
    const updated = [newMsg, ...all];
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(updated));
    return newMsg;
  },

  updateMessageStatus: (id: string, status: ContactMessage['status']) => {
    const all = storageService.getMessages();
    const updated = all.map(m => (m.id === id ? { ...m, status } : m));
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(updated));
    return updated;
  },

  deleteMessage: (id: string) => {
    const all = storageService.getMessages();
    const updated = all.filter(m => m.id !== id);
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(updated));
    return updated;
  },

  // Admin Auth state
  isAdminLoggedIn: (): boolean => {
    return localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
  },

  setAdminLoggedIn: (val: boolean) => {
    if (val) {
      localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
    } else {
      localStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
    }
  },

  // Reset to initial demo data
  resetAllData: () => {
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(initialServices));
    localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(initialTestimonials));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(initialSiteSettings));
    localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(initialConsultations));
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(initialMessages));
  }
};
