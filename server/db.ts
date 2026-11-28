import fs from 'fs';
import path from 'path';
import { hashPassword } from './crypto';
import { initialServices, initialTestimonials, initialSiteSettings, initialConsultations, initialMessages } from '../src/data/initialData';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'kalaajadu.json');

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  requestCount: number;
  lastRequestDate: string;
  requestIds: string[];
  status: 'active' | 'vip' | 'blocked';
  createdAt: string;
}

export interface MediaRecord {
  id: string;
  title: string;
  url: string;
  category: 'hero' | 'service' | 'guruji' | 'testimonials' | 'logo' | 'background' | 'other';
  size?: string;
  createdAt: string;
}

interface DBStructure {
  admin: {
    username: string;
    salt: string;
    passwordHash: string;
    role: string;
    updatedAt: string;
  };
  requests: any[];
  customers: CustomerRecord[];
  messages: any[];
  services: any[];
  testimonials: any[];
  settings: any;
  media: MediaRecord[];
  lastInitialDataMtime?: number;
}

const INITIAL_DATA_FILE = path.resolve(process.cwd(), 'src/data/initialData.ts');

function writeSyncToInitialDataFile(data: DBStructure) {
  try {
    if (!fs.existsSync(INITIAL_DATA_FILE)) return;
    const content = `import { ServiceItem, TestimonialItem, ConsultationRequest, ContactMessage, SiteSettings } from '../types';

export const initialServices: ServiceItem[] = ${JSON.stringify(data.services, null, 2)};

export const initialTestimonials: TestimonialItem[] = ${JSON.stringify(data.testimonials, null, 2)};

export const initialSiteSettings: SiteSettings = ${JSON.stringify(data.settings, null, 2)};

export const initialConsultations: ConsultationRequest[] = ${JSON.stringify(data.requests || [], null, 2)};

export const initialMessages: ContactMessage[] = ${JSON.stringify(data.messages || [], null, 2)};
`;
    fs.writeFileSync(INITIAL_DATA_FILE, content, 'utf-8');
  } catch (err) {
    console.error('Failed to sync to initialData.ts:', err);
  }
}

function ensureDirectoryExists() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function initDefaultDB(): DBStructure {
  // Hash initial credentials: Bisu / Bisu
  const { salt, hash } = hashPassword('Bisu');

  // Clean state: No demo customers or orders
  const initialCusts: CustomerRecord[] = [];

  const initialMediaList: MediaRecord[] = [
    {
      id: 'med-1',
      title: 'Guruji Tantra Fire Sadhana (Hero Banner)',
      url: '/assets/images/hero_guruji_tantra_1790577086688.jpg',
      category: 'hero',
      createdAt: '2026-09-27T00:00:00Z'
    },
    {
      id: 'med-2',
      title: 'Tantric Proof Altar with Pentagram & Skulls',
      url: '/assets/images/altar_proof_banner_1790577099294.jpg',
      category: 'background',
      createdAt: '2026-09-27T00:00:00Z'
    },
    {
      id: 'med-3',
      title: 'Guruji Sanctum Portrait',
      url: '/assets/images/guruji_portrait_1790577120687.jpg',
      category: 'guruji',
      createdAt: '2026-09-27T00:00:00Z'
    },
    {
      id: 'med-4',
      title: 'Trishul Yantra Seal Insignia',
      url: '/assets/images/trishul_yantra_insignia_1790577132939.jpg',
      category: 'logo',
      createdAt: '2026-09-27T00:00:00Z'
    },
    {
      id: 'med-5',
      title: 'Love Back Consultation Photo',
      url: '/assets/images/svc_love_back_1790577153916.jpg',
      category: 'service',
      createdAt: '2026-09-27T00:00:00Z'
    },
    {
      id: 'med-6',
      title: 'Vashikaran Mystical Eyes Photo',
      url: '/assets/images/svc_vashikaran_1790577164059.jpg',
      category: 'service',
      createdAt: '2026-09-27T00:00:00Z'
    },
    {
      id: 'med-7',
      title: 'Business Wealth Altar Diya & Coins',
      url: '/assets/images/svc_business_growth_1790577174537.jpg',
      category: 'service',
      createdAt: '2026-09-27T00:00:00Z'
    }
  ];

  return {
    admin: {
      username: 'Bisu',
      salt,
      passwordHash: hash,
      role: 'superadmin',
      updatedAt: new Date().toISOString()
    },
    requests: [],
    customers: [],
    messages: [],
    services: initialServices,
    testimonials: initialTestimonials,
    settings: initialSiteSettings,
    media: initialMediaList
  };
}

class Database {
  private data: DBStructure;

  constructor() {
    ensureDirectoryExists();
    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw);
        // Ensure admin has Bisu if not set
        if (!this.data.admin || !this.data.admin.passwordHash) {
          const defaults = initDefaultDB();
          this.data.admin = defaults.admin;
          this.save(false);
        }
        // Sync any script edits made in src/data/initialData.ts
        this.syncFromScriptIfChanged();
      } catch (e) {
        console.error('Error reading db.json, reinitializing default:', e);
        this.data = initDefaultDB();
        this.save(true);
      }
    } else {
      this.data = initDefaultDB();
      this.save(true);
    }
  }

  public syncFromScriptIfChanged() {
    try {
      if (!fs.existsSync(INITIAL_DATA_FILE)) return;
      const currentStat = fs.statSync(INITIAL_DATA_FILE);
      const lastMtime = this.data.lastInitialDataMtime || 0;

      // Check if initialData.ts was modified on disk or if lastMtime is not set
      if (currentStat.mtimeMs > lastMtime) {
        // Merge settings from initialSiteSettings
        this.data.settings = {
          ...this.data.settings,
          ...initialSiteSettings
        };

        // Merge services from initialServices (updating matching existing or adding new)
        if (Array.isArray(initialServices) && initialServices.length > 0) {
          const serviceMap = new Map(this.data.services.map(s => [s.id, s]));
          initialServices.forEach(initSvc => {
            const existing = serviceMap.get(initSvc.id);
            if (existing) {
              serviceMap.set(initSvc.id, { ...existing, ...initSvc });
            } else {
              serviceMap.set(initSvc.id, initSvc);
            }
          });
          this.data.services = Array.from(serviceMap.values());
        }

        // Merge testimonials from initialTestimonials
        if (Array.isArray(initialTestimonials) && initialTestimonials.length > 0) {
          const testMap = new Map(this.data.testimonials.map(t => [t.id, t]));
          initialTestimonials.forEach(initTest => {
            const existing = testMap.get(initTest.id);
            if (existing) {
              testMap.set(initTest.id, { ...existing, ...initTest });
            } else {
              testMap.set(initTest.id, initTest);
            }
          });
          this.data.testimonials = Array.from(testMap.values());
        }

        this.data.lastInitialDataMtime = currentStat.mtimeMs;
        this.save(false);
      }
    } catch (e) {
      console.error('Error syncing from script:', e);
    }
  }

  private save(syncToScript = true) {
    try {
      ensureDirectoryExists();
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
      if (syncToScript) {
        writeSyncToInitialDataFile(this.data);
        if (fs.existsSync(INITIAL_DATA_FILE)) {
          this.data.lastInitialDataMtime = fs.statSync(INITIAL_DATA_FILE).mtimeMs;
        }
      }
    } catch (e) {
      console.error('Failed to save db.json:', e);
    }
  }

  // Admin
  getAdmin() {
    return this.data.admin;
  }

  updateAdmin(newUsername: string, newSalt: string, newHash: string) {
    this.data.admin = {
      username: newUsername,
      salt: newSalt,
      passwordHash: newHash,
      role: 'superadmin',
      updatedAt: new Date().toISOString()
    };
    this.save();
    return { username: this.data.admin.username, updatedAt: this.data.admin.updatedAt };
  }

  // Requests / Orders
  getRequests() {
    return this.data.requests;
  }

  getRequestByIdOrOrderId(query: string) {
    if (!query) return null;
    const cleanQuery = query.trim().toUpperCase().replace(/^#/, '');
    const cleanPhone = query.trim().replace(/[^0-9]/g, '');
    return this.data.requests.find(r => {
      const matchId = r.id && r.id.toUpperCase().replace(/^#/, '') === cleanQuery;
      const matchOrderId = r.orderId && r.orderId.toUpperCase().replace(/^#/, '') === cleanQuery;
      const matchTrx = r.transactionId && r.transactionId.toUpperCase() === cleanQuery;
      const matchPhone = cleanPhone && cleanPhone.length >= 8 && r.phone.replace(/[^0-9]/g, '').endsWith(cleanPhone);
      return matchId || matchOrderId || matchTrx || matchPhone;
    }) || null;
  }

  addRequest(req: any) {
    // Generate unique formatted Order ID like #ORD-2026-1001
    const orderSequence = 1000 + (this.data.requests.length + 1);
    const generatedOrderId = req.orderId || req.id || `ORD-2026-${orderSequence}`;

    const newReq = {
      ...req,
      id: generatedOrderId,
      orderId: generatedOrderId,
      selectedOptions: req.selectedOptions || {},
      selectedOptionsSummary: req.selectedOptionsSummary || '',
      transactionId: req.transactionId || '',
      paymentMethod: req.paymentMethod || 'PhonePe / UPI / Cash',
      paymentAmount: req.paymentAmount !== undefined ? req.paymentAmount : 151,
      paymentCurrency: req.paymentCurrency || 'INR',
      paymentStatus: req.paymentStatus || (req.transactionId ? 'pending_verification' : 'unpaid'),
      status: req.status || 'new',
      trackingStatus: req.trackingStatus || 'pending',
      trackingStep: req.trackingStep || 1,
      trackingNotes: req.trackingNotes || 'অর্ডার ও গুরুদক্ষিণা বিবরণ গ্রহণ করা হয়েছে। তন্ত্র ক্রিয়ার সংকল্প প্রস্তুত হচ্ছে।',
      createdAt: req.createdAt || new Date().toISOString()
    };
    this.data.requests.unshift(newReq);

    // Sync into Customers list
    const customerPhone = newReq.phone.trim();
    let customer = this.data.customers.find(c => c.phone.replace(/[^0-9]/g, '') === customerPhone.replace(/[^0-9]/g, ''));
    if (customer) {
      customer.requestCount += 1;
      customer.lastRequestDate = newReq.createdAt;
      customer.name = newReq.fullName || customer.name;
      if (!customer.requestIds.includes(newReq.id)) {
        customer.requestIds.push(newReq.id);
      }
    } else {
      customer = {
        id: `cust-${Date.now().toString(36)}`,
        name: newReq.fullName,
        phone: newReq.phone,
        whatsapp: newReq.whatsapp || newReq.phone,
        email: newReq.email || '',
        requestCount: 1,
        lastRequestDate: newReq.createdAt,
        requestIds: [newReq.id],
        status: 'active',
        createdAt: new Date().toISOString()
      };
      this.data.customers.unshift(customer);
    }

    this.save();
    return newReq;
  }

  updateRequest(id: string, updates: any) {
    const idx = this.data.requests.findIndex(r => r.id === id);
    if (idx !== -1) {
      this.data.requests[idx] = { ...this.data.requests[idx], ...updates, updatedAt: new Date().toISOString() };
      this.save();
      return this.data.requests[idx];
    }
    return null;
  }

  deleteRequest(id: string) {
    this.data.requests = this.data.requests.filter(r => r.id !== id);
    // remove from customer list
    this.data.customers.forEach(c => {
      c.requestIds = c.requestIds.filter(reqId => reqId !== id);
      c.requestCount = c.requestIds.length;
    });
    this.save();
    return true;
  }

  clearAllRequests() {
    this.data.requests = [];
    this.data.customers = [];
    this.save();
    return true;
  }

  // Customers
  getCustomers() {
    return this.data.customers;
  }

  // Messages
  getMessages() {
    return this.data.messages;
  }

  addMessage(msg: any) {
    const newMsg = {
      ...msg,
      id: msg.id || `msg-${Date.now().toString(36)}`,
      status: msg.status || 'unread',
      createdAt: msg.createdAt || new Date().toISOString()
    };
    this.data.messages.unshift(newMsg);
    this.save();
    return newMsg;
  }

  updateMessage(id: string, updates: any) {
    const idx = this.data.messages.findIndex(m => m.id === id);
    if (idx !== -1) {
      this.data.messages[idx] = { ...this.data.messages[idx], ...updates };
      this.save();
      return this.data.messages[idx];
    }
    return null;
  }

  deleteMessage(id: string) {
    this.data.messages = this.data.messages.filter(m => m.id !== id);
    this.save();
    return true;
  }

  // Services
  getServices() {
    this.syncFromScriptIfChanged();
    return this.data.services;
  }

  saveServices(services: any[]) {
    this.data.services = services;
    this.save(true);
    return this.data.services;
  }

  // Testimonials
  getTestimonials() {
    this.syncFromScriptIfChanged();
    return this.data.testimonials;
  }

  saveTestimonials(testimonials: any[]) {
    this.data.testimonials = testimonials;
    this.save(true);
    return this.data.testimonials;
  }

  // Settings
  getSettings() {
    this.syncFromScriptIfChanged();
    return this.data.settings;
  }

  saveSettings(settings: any) {
    this.data.settings = { ...this.data.settings, ...settings };
    this.save(true);
    return this.data.settings;
  }

  // Media
  getMedia() {
    return this.data.media;
  }

  addMedia(item: Omit<MediaRecord, 'id' | 'createdAt'>) {
    const newMedia: MediaRecord = {
      ...item,
      id: `med-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString()
    };
    this.data.media.unshift(newMedia);
    this.save();
    return newMedia;
  }

  deleteMedia(id: string) {
    this.data.media = this.data.media.filter(m => m.id !== id);
    this.save();
    return true;
  }

  resetAll() {
    this.data = initDefaultDB();
    this.save();
    return true;
  }
}

export const db = new Database();
