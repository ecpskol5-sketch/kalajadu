import React, { useState, useEffect } from 'react';
import {
  ServiceItem,
  TestimonialItem,
  ConsultationRequest,
  ContactMessage,
  SiteSettings,
} from '../types';
import { api, Customer, MediaItem } from '../services/api';
import { TridentLogo, WhatsAppIcon } from '../components/Icons';
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Mail,
  Globe,
  Home,
  UserCheck,
  Sparkles,
  MessageCircle,
  FileText,
  Image as ImageIcon,
  Settings,
  PhoneCall,
  Share2,
  Search,
  KeyRound,
  LogOut,
  Plus,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  CheckCircle,
  Clock,
  ExternalLink,
  ChevronRight,
  Shield,
  Save,
  RotateCcw,
  Copy,
  Check,
  X,
  Upload,
  Download,
  QrCode,
  CreditCard,
} from 'lucide-react';

interface AdminDashboardPageProps {
  onLogout: () => void;
  onNavigateHome: () => void;
  onDataChanged: () => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  onLogout,
  onNavigateHome,
  onDataChanged,
}) => {
  // Navigation active tab
  const [activeMenu, setActiveMenu] = useState<string>('dashboard');
  const [activeSubMenu, setActiveSubMenu] = useState<string>('all');

  // Loaded Data
  const [requests, setRequests] = useState<ConsultationRequest[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // Selected modals
  const [selectedRequest, setSelectedRequest] = useState<ConsultationRequest | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isAddingService, setIsAddingService] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);
  const [isAddingTestimonial, setIsAddingTestimonial] = useState(false);

  // New Media modal
  const [isAddingMedia, setIsAddingMedia] = useState(false);
  const [newMediaForm, setNewMediaForm] = useState({ title: '', url: '', category: 'service' });
  const [copiedUrl, setCopiedUrl] = useState('');

  // Admin Account change form
  const [accountForm, setAccountForm] = useState({
    currentAdminId: '',
    newAdminId: '',
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [accountStatus, setAccountStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  // Load all data from API
  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const [reqs, custs, msgs, svcs, tests, sets, meds] = await Promise.all([
        api.getRequests(),
        api.getCustomers(),
        api.getMessages(),
        api.getServices(),
        api.getTestimonials(),
        api.getSettings(),
        api.getMedia(),
      ]);
      setRequests(reqs);
      setCustomers(custs);
      setMessages(msgs);
      setServices(svcs);
      setTestimonials(tests);
      setSettings(sets);
      setMediaList(meds);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const showNotification = (msg: string) => {
    setSaveSuccessMsg(msg);
    setTimeout(() => setSaveSuccessMsg(''), 4000);
  };

  // Handlers for Requests
  const handleUpdateStatus = async (id: string, status: ConsultationRequest['status']) => {
    await api.updateRequestStatus(id, status);
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    if (selectedRequest?.id === id) {
      setSelectedRequest({ ...selectedRequest, status });
    }
    showNotification('Request status updated');
    onDataChanged();
  };

  const handleDeleteRequest = async (id: string) => {
    if (window.confirm('Delete this consultation order permanently?')) {
      await api.deleteRequest(id);
      setRequests((prev) => prev.filter((r) => r.id !== id));
      if (selectedRequest?.id === id) setSelectedRequest(null);
      showNotification('Request deleted');
      onDataChanged();
    }
  };

  const handleClearAllRequests = async () => {
    if (window.confirm('Are you sure you want to permanently clear all orders and return to a clean 0 state?')) {
      await api.clearAllRequests();
      setRequests([]);
      setSelectedRequest(null);
      showNotification('All orders cleared to 0 clean state');
      onDataChanged();
    }
  };

  // Handlers for Messages
  const handleUpdateMessageStatus = async (id: string, status: ContactMessage['status']) => {
    await api.updateMessageStatus(id, status);
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    showNotification('Message status updated');
  };

  const handleDeleteMessage = async (id: string) => {
    if (window.confirm('Delete this message?')) {
      await api.deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      showNotification('Message deleted');
    }
  };

  // Handlers for Services
  const handleTogglePublishService = async (id: string) => {
    const updated = services.map((s) => (s.id === id ? { ...s, published: !s.published } : s));
    await api.saveServices(updated);
    setServices(updated);
    showNotification('Service publish status updated');
    onDataChanged();
  };

  const handleDeleteService = async (id: string) => {
    if (window.confirm('Delete this service permanently?')) {
      await api.deleteService(id);
      setServices((prev) => prev.filter((s) => s.id !== id));
      showNotification('Service deleted');
      onDataChanged();
    }
  };

  const handleSaveService = async (service: ServiceItem) => {
    if (isAddingService) {
      await api.addService(service);
    } else {
      const updated = services.map((s) => (s.id === service.id ? service : s));
      await api.saveServices(updated);
    }
    setEditingService(null);
    setIsAddingService(false);
    await loadAllData();
    showNotification('Service saved successfully');
    onDataChanged();
  };

  // Handlers for Testimonials
  const handleTogglePublishTestimonial = async (id: string) => {
    const updated = testimonials.map((t) => (t.id === id ? { ...t, published: !t.published } : t));
    await api.saveTestimonials(updated);
    setTestimonials(updated);
    showNotification('Testimonial status updated');
    onDataChanged();
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (window.confirm('Delete this testimonial?')) {
      await api.deleteTestimonial(id);
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      showNotification('Testimonial deleted');
      onDataChanged();
    }
  };

  const handleSaveTestimonial = async (testimonial: TestimonialItem) => {
    if (isAddingTestimonial) {
      await api.addTestimonial(testimonial);
    } else {
      const updated = testimonials.map((t) => (t.id === testimonial.id ? testimonial : t));
      await api.saveTestimonials(updated);
    }
    setEditingTestimonial(null);
    setIsAddingTestimonial(false);
    await loadAllData();
    showNotification('Testimonial saved');
    onDataChanged();
  };

  // Settings Save
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    await api.saveSettings(settings);
    showNotification('Website settings saved and live on public site');
    onDataChanged();
  };

  // Media Handlers
  const handleAddMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaForm.title || !newMediaForm.url) return;
    const added = await api.addMedia(newMediaForm);
    setMediaList([added, ...mediaList]);
    setIsAddingMedia(false);
    setNewMediaForm({ title: '', url: '', category: 'service' });
    showNotification('Media asset added to library');
  };

  const handleDeleteMedia = async (id: string) => {
    if (window.confirm('Delete this media asset?')) {
      await api.deleteMedia(id);
      setMediaList((prev) => prev.filter((m) => m.id !== id));
      showNotification('Media asset removed');
    }
  };

  // Change Admin Account Credentials
  const handleUpdateAdminAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setAccountStatus(null);

    if (accountForm.newPassword !== accountForm.confirmNewPassword) {
      setAccountStatus({ type: 'error', msg: 'New Password and Confirm Password do not match' });
      return;
    }

    try {
      await api.changeCredentials(
        accountForm.currentAdminId,
        accountForm.currentPassword,
        accountForm.newAdminId,
        accountForm.newPassword
      );
      setAccountStatus({ type: 'success', msg: 'Admin credentials successfully updated!' });
      setAccountForm({
        currentAdminId: '',
        newAdminId: '',
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: '',
      });
      showNotification('Credentials updated successfully');
    } catch (err: any) {
      setAccountStatus({ type: 'error', msg: err.message || 'Failed to update credentials' });
    }
  };

  // Counts
  const newRequestsCount = requests.filter((r) => r.status === 'new').length;
  const unreadMessagesCount = messages.filter((m) => m.status === 'unread').length;

  return (
    <div className="min-h-screen bg-[#070509] text-zinc-200 flex flex-col font-sans select-none">
      {/* Top Header Bar */}
      <header className="h-16 bg-[#0c0810] border-b border-red-950/80 px-4 sm:px-6 flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center gap-3">
          <TridentLogo className="w-8 h-9 text-red-600" />
          <div className="flex flex-col">
            <span className="font-cinzel font-black text-lg tracking-[0.18em] text-red-600 uppercase">
              KALAA JADU
            </span>
            <span className="text-[10px] text-zinc-400 font-cinzel tracking-wider uppercase font-semibold">
              Master Admin Panel
            </span>
          </div>
        </div>

        {/* Center / Right controls */}
        <div className="flex items-center gap-4">
          {/* Live Status indicator */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/50 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>ONLINE</span>
          </div>

          {/* View Website Publicly */}
          <button
            onClick={onNavigateHome}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-950/80 bg-black/50 text-xs text-zinc-300 hover:text-white hover:border-red-700 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">View Public Website</span>
          </button>

          {/* Logout */}
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/70 hover:bg-red-900 border border-red-800 text-xs text-red-300 font-medium transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Layout: Sidebar + Content */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar Navigation (Matching Section 6 & 33) */}
        <aside className="w-64 bg-[#09060c] border-r border-red-950/70 p-3 overflow-y-auto flex flex-col justify-between shrink-0">
          <div className="space-y-6">
            
            {/* Main Menu */}
            <div>
              <div className="px-3 pb-2 text-[10px] font-cinzel uppercase tracking-[0.2em] text-zinc-500 font-bold">
                Main
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveMenu('dashboard')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-cinzel font-medium transition-colors ${
                    activeMenu === 'dashboard'
                      ? 'bg-red-950/80 text-white border border-red-800/80 shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <LayoutDashboard className="w-4 h-4 text-red-500" />
                    <span>Dashboard</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setActiveMenu('requests');
                    setActiveSubMenu('all');
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-cinzel font-medium transition-colors ${
                    activeMenu === 'requests'
                      ? 'bg-red-950/80 text-white border border-red-800/80 shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="w-4 h-4 text-red-500" />
                    <span>Orders / Requests</span>
                  </div>
                  {newRequestsCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-red-600 text-white font-mono">
                      {newRequestsCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveMenu('customers')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-cinzel font-medium transition-colors ${
                    activeMenu === 'customers'
                      ? 'bg-red-950/80 text-white border border-red-800/80 shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Users className="w-4 h-4 text-red-500" />
                    <span>Customers</span>
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono">{customers.length}</span>
                </button>

                <button
                  onClick={() => setActiveMenu('messages')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-cinzel font-medium transition-colors ${
                    activeMenu === 'messages'
                      ? 'bg-red-950/80 text-white border border-red-800/80 shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-red-500" />
                    <span>Messages</span>
                  </div>
                  {unreadMessagesCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-600 text-white font-mono">
                      {unreadMessagesCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Website Section */}
            <div>
              <div className="px-3 pb-2 text-[10px] font-cinzel uppercase tracking-[0.2em] text-zinc-500 font-bold">
                Website
              </div>
              <div className="space-y-1">
                {[
                  { id: 'web-home', label: 'Homepage', icon: Home },
                  { id: 'web-trust', label: 'Trust Features', icon: Shield },
                  { id: 'web-about', label: 'About Guruji', icon: UserCheck },
                  { id: 'web-services', label: 'Services', icon: Sparkles },
                  { id: 'web-testimonials', label: 'Testimonials', icon: MessageCircle },
                  { id: 'web-cta', label: 'Proof / CTA Section', icon: FileText },
                  { id: 'web-contact', label: 'Contact Information', icon: PhoneCall },
                  { id: 'web-footer', label: 'Footer', icon: Globe },
                  { id: 'web-media', label: 'Media Library', icon: ImageIcon },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveMenu(item.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-cinzel transition-colors ${
                        isActive
                          ? 'bg-red-950/70 text-red-300 border border-red-900/80 font-semibold'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 text-red-500/80" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Settings Section */}
            <div>
              <div className="px-3 pb-2 text-[10px] font-cinzel uppercase tracking-[0.2em] text-zinc-500 font-bold">
                Settings
              </div>
              <div className="space-y-1">
                {[
                  { id: 'set-general', label: 'General Settings', icon: Settings },
                  { id: 'set-payment', label: 'Guru Dakshina & QR', icon: QrCode },
                  { id: 'set-whatsapp', label: 'WhatsApp', icon: WhatsAppIcon },
                  { id: 'set-social', label: 'Social Media', icon: Share2 },
                  { id: 'set-seo', label: 'SEO Settings', icon: Search },
                  { id: 'set-account', label: 'Admin Account', icon: KeyRound },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveMenu(item.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-cinzel transition-colors ${
                        isActive
                          ? 'bg-red-950/70 text-red-300 border border-red-900/80 font-semibold'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 text-red-500/80" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Sidebar Footer */}
          <div className="pt-4 border-t border-zinc-900 text-[11px] text-zinc-500 font-mono">
            <div>KALAA JADU v2.0</div>
            <div className="text-[10px] text-zinc-600">Encrypted DB • Session Active</div>
          </div>
        </aside>

        {/* Main Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#070509]">
          
          {/* Notification Banner */}
          {saveSuccessMsg && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-700/80 text-emerald-200 text-xs flex items-center gap-2.5 shadow-lg animate-in fade-in">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-medium">{saveSuccessMsg}</span>
            </div>
          )}

          {/* SECTION: DASHBOARD */}
          {activeMenu === 'dashboard' && (
            <div className="space-y-8">
              {/* Welcome Heading */}
              <div>
                <h2 className="font-cinzel text-2xl font-bold text-white tracking-wider">
                  Admin Command Dashboard
                </h2>
                <p className="text-xs text-zinc-400 mt-1 font-bengali">
                  সকল ক্লায়েন্ট অনুরোধ, সেবা তালিকা, বার্তা এবং ওয়েবসাইটের সার্বিক নিয়ন্ত্রণ ব্যবস্থা।
                </p>
              </div>

              {/* Metric Cards Grid (Matching Section 5) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {/* Requests Box */}
                <div className="p-5 rounded-2xl bg-[#0f0a13] border border-red-950/80 shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-cinzel text-zinc-400 uppercase tracking-wider block">
                      Total Requests
                    </span>
                    <div className="text-3xl font-black font-mono text-zinc-100 mt-1">
                      {requests.length}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-cinzel text-red-400 uppercase tracking-wider block">
                      New Requests
                    </span>
                    <div className="text-3xl font-black font-mono text-red-500 mt-1">
                      {newRequestsCount}
                    </div>
                  </div>
                </div>

                {/* Services & Testimonials Box */}
                <div className="p-5 rounded-2xl bg-[#0f0a13] border border-red-950/80 shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-cinzel text-zinc-400 uppercase tracking-wider block">
                      Services
                    </span>
                    <div className="text-3xl font-black font-mono text-zinc-100 mt-1">
                      {services.length}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-cinzel text-zinc-400 uppercase tracking-wider block">
                      Testimonials
                    </span>
                    <div className="text-3xl font-black font-mono text-purple-400 mt-1">
                      {testimonials.length}
                    </div>
                  </div>
                </div>

                {/* Messages & Website Status Box */}
                <div className="p-5 rounded-2xl bg-[#0f0a13] border border-red-950/80 shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-cinzel text-zinc-400 uppercase tracking-wider block">
                      Messages
                    </span>
                    <div className="text-3xl font-black font-mono text-zinc-100 mt-1">
                      {messages.length}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-cinzel text-emerald-400 uppercase tracking-wider block">
                      Website Status
                    </span>
                    <div className="text-2xl font-black font-mono text-emerald-400 mt-1 flex items-center gap-1.5 justify-end">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>ONLINE</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Quick Actions (Matching Section 32) */}
              <div>
                <h3 className="font-cinzel text-sm font-bold text-zinc-300 uppercase tracking-widest mb-3">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                  <button
                    onClick={() => {
                      setActiveMenu('web-services');
                      setIsAddingService(true);
                    }}
                    className="p-3 rounded-xl bg-[#130b17] border border-red-950 hover:border-red-700/80 text-center transition-all group"
                  >
                    <Plus className="w-5 h-5 text-red-500 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-cinzel text-zinc-300 block">Add Service</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveMenu('web-testimonials');
                      setIsAddingTestimonial(true);
                    }}
                    className="p-3 rounded-xl bg-[#130b17] border border-red-950 hover:border-red-700/80 text-center transition-all group"
                  >
                    <Plus className="w-5 h-5 text-purple-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-cinzel text-zinc-300 block">Add Testimonial</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveMenu('requests');
                      setActiveSubMenu('new');
                    }}
                    className="p-3 rounded-xl bg-[#130b17] border border-red-950 hover:border-red-700/80 text-center transition-all group"
                  >
                    <ShoppingBag className="w-5 h-5 text-amber-500 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-cinzel text-zinc-300 block">New Requests</span>
                  </button>

                  <button
                    onClick={() => setActiveMenu('web-home')}
                    className="p-3 rounded-xl bg-[#130b17] border border-red-950 hover:border-red-700/80 text-center transition-all group"
                  >
                    <Home className="w-5 h-5 text-red-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-cinzel text-zinc-300 block">Edit Homepage</span>
                  </button>

                  <button
                    onClick={() => setActiveMenu('web-contact')}
                    className="p-3 rounded-xl bg-[#130b17] border border-red-950 hover:border-red-700/80 text-center transition-all group"
                  >
                    <PhoneCall className="w-5 h-5 text-blue-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-cinzel text-zinc-300 block">Contact Info</span>
                  </button>

                  <button
                    onClick={() => setActiveMenu('set-whatsapp')}
                    className="p-3 rounded-xl bg-[#130b17] border border-red-950 hover:border-red-700/80 text-center transition-all group"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-emerald-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-cinzel text-zinc-300 block">WhatsApp</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveMenu('web-media');
                      setIsAddingMedia(true);
                    }}
                    className="p-3 rounded-xl bg-[#130b17] border border-red-950 hover:border-red-700/80 text-center transition-all group"
                  >
                    <Upload className="w-5 h-5 text-zinc-300 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-cinzel text-zinc-300 block">Upload Logo</span>
                  </button>
                </div>
              </div>

              {/* Latest Consultation Orders Table Preview */}
              <div className="p-6 rounded-2xl bg-[#0e0912] border border-red-950/80 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-cinzel text-base font-bold text-white uppercase tracking-wider">
                    Recent Consultation Inquiries
                  </h3>
                  <button
                    onClick={() => setActiveMenu('requests')}
                    className="text-xs text-red-400 hover:underline font-cinzel"
                  >
                    Manage All Orders →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#140b17] text-zinc-400 uppercase font-cinzel text-[10px] tracking-wider border-b border-red-950">
                      <tr>
                        <th className="p-3">Ref ID</th>
                        <th className="p-3">Client Name</th>
                        <th className="p-3">Service</th>
                        <th className="p-3">Phone</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Received</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900 text-zinc-300">
                      {requests.slice(0, 5).map((r) => (
                        <tr key={r.id} className="hover:bg-red-950/20">
                          <td className="p-3 font-mono text-zinc-500">{r.id}</td>
                          <td className="p-3 font-bold text-zinc-100 font-bengali">{r.fullName}</td>
                          <td className="p-3 text-red-300 font-bengali">{r.serviceName}</td>
                          <td className="p-3 font-mono text-zinc-400">{r.phone}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono ${
                                r.status === 'new'
                                  ? 'bg-red-950 text-red-400 border border-red-800'
                                  : r.status === 'contacted'
                                  ? 'bg-blue-950 text-blue-400 border border-blue-800'
                                  : r.status === 'completed'
                                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                                  : 'bg-zinc-800 text-zinc-400'
                              }`}
                            >
                              {r.status}
                            </span>
                          </td>
                          <td className="p-3 text-zinc-500 font-mono">
                            {new Date(r.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => {
                                setSelectedRequest(r);
                                setActiveMenu('requests');
                              }}
                              className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-semibold"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: ORDERS / CONSULTATION REQUESTS (Section 7 & 8) */}
          {activeMenu === 'requests' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                    Consultation Orders & Requests
                  </h2>
                  <p className="text-xs text-zinc-400 font-bengali">
                    কোন গ্রাহক কী সমস্যা বা সেবার জন্য আবেদন করেছেন তার বিস্তারিত তালিকা।
                  </p>
                </div>

                {/* Right tools: Search Bar + Clear All Orders */}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Search client, phone, service..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 pr-4 py-2 rounded-xl bg-black border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-red-600"
                    />
                  </div>

                  {requests.length > 0 && (
                    <button
                      onClick={handleClearAllRequests}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-950/80 hover:bg-red-900 border border-red-800 text-red-300 text-xs font-semibold cursor-pointer"
                      title="Clear all orders to 0 clean state"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear All Orders</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Status Filter Tabs (Section 33) */}
              <div className="flex flex-wrap gap-2 border-b border-red-950/80 pb-3">
                {[
                  { id: 'all', label: 'All Requests', count: requests.length },
                  { id: 'new', label: 'New', count: requests.filter((r) => r.status === 'new').length },
                  { id: 'contacted', label: 'Contacted', count: requests.filter((r) => r.status === 'contacted').length },
                  { id: 'in_progress', label: 'In Progress', count: requests.filter((r) => r.status === 'in_progress').length },
                  { id: 'completed', label: 'Completed', count: requests.filter((r) => r.status === 'completed').length },
                  { id: 'cancelled', label: 'Cancelled', count: requests.filter((r) => r.status === 'cancelled').length },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSubMenu(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-cinzel transition-all ${
                      activeSubMenu === tab.id
                        ? 'bg-red-950 text-white border border-red-700 font-bold'
                        : 'bg-[#100b14] text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] bg-black/60 font-mono">
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Table matching Section 7 */}
              <div className="rounded-2xl border border-red-950/80 overflow-hidden bg-[#0d0811]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#140b17] text-zinc-400 uppercase font-cinzel text-[10px] tracking-wider border-b border-red-950">
                      <tr>
                        <th className="p-3.5">ID</th>
                        <th className="p-3.5">Customer Name</th>
                        <th className="p-3.5">Phone</th>
                        <th className="p-3.5">Service</th>
                        <th className="p-3.5">Guru Dakshina (TrxID)</th>
                        <th className="p-3.5">Date</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900 text-zinc-300">
                      {requests
                        .filter((r) => {
                          if (activeSubMenu !== 'all' && r.status !== activeSubMenu) return false;
                          if (
                            searchQuery &&
                            !r.fullName.toLowerCase().includes(searchQuery.toLowerCase()) &&
                            !r.phone.includes(searchQuery) &&
                            !r.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) &&
                            !(r.transactionId || '').toLowerCase().includes(searchQuery.toLowerCase())
                          ) {
                            return false;
                          }
                          return true;
                        })
                        .map((r) => (
                          <tr key={r.id} className="hover:bg-red-950/20 transition-colors">
                            <td className="p-3.5 font-mono text-zinc-500 font-bold">#{r.id}</td>
                            <td className="p-3.5 font-bold text-zinc-100 font-bengali text-sm">
                              {r.fullName}
                            </td>
                            <td className="p-3.5 font-mono text-zinc-400">
                              <a
                                href={`https://wa.me/${(r.whatsapp || r.phone).replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="hover:underline flex items-center gap-1 text-emerald-400"
                              >
                                <WhatsAppIcon className="w-3.5 h-3.5" />
                                <span>{r.phone}</span>
                              </a>
                            </td>
                            <td className="p-3.5 text-red-300 font-bengali font-semibold">
                              {r.serviceName}
                            </td>
                            <td className="p-3.5">
                              {r.transactionId ? (
                                <div className="space-y-0.5 font-mono">
                                  <div className="text-emerald-400 font-bold text-xs select-all">
                                    {r.transactionId}
                                  </div>
                                  <div className="text-[10px] text-zinc-500">
                                    {r.paymentAmount || 151} {r.paymentCurrency || 'INR'} • {r.paymentMethod || 'UPI'}
                                  </div>
                                </div>
                              ) : (
                                <span className="text-zinc-600 text-[11px] italic">No TrxID</span>
                              )}
                            </td>
                            <td className="p-3.5 text-zinc-500 font-mono whitespace-nowrap">
                              {new Date(r.createdAt).toLocaleDateString()}
                            </td>
                            <td className="p-3.5">
                              <select
                                value={r.status}
                                onChange={(e) =>
                                  handleUpdateStatus(r.id, e.target.value as ConsultationRequest['status'])
                                }
                                className="bg-black border border-zinc-800 text-[11px] rounded px-2 py-1 text-zinc-200 focus:border-red-600"
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="p-3.5 text-right whitespace-nowrap space-x-2">
                              <button
                                onClick={() => setSelectedRequest(r)}
                                className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold cursor-pointer"
                              >
                                View
                              </button>
                              <button
                                onClick={() => handleDeleteRequest(r.id)}
                                className="p-1 rounded text-red-500 hover:bg-red-950"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                  {requests.length === 0 && (
                    <div className="py-16 text-center space-y-3 bg-[#0a060d]">
                      <div className="w-14 h-14 rounded-full bg-red-950/40 border border-red-800/60 flex items-center justify-center text-red-500 mx-auto">
                        <ShoppingBag className="w-7 h-7" />
                      </div>
                      <h3 className="font-cinzel text-base font-bold text-white uppercase tracking-wider">
                        No Consultation Orders Found (Clean State)
                      </h3>
                      <p className="text-xs text-zinc-400 font-bengali max-w-md mx-auto">
                        অর্ডার সেকশন সম্পূর্ণ খালি ও ক্লিন। কোনো ডেমো বা ফেক অর্ডার নেই। সাইটে আসল গ্রাহকরা পরামর্শ আবেদন বা গুরুদক্ষিণা সাবমিট করলে এখানে রিয়েল-টাইমে প্রদর্শিত হবে।
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Request Details Modal (Matching Section 8) */}
              {selectedRequest && (
                <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
                  <div className="bg-[#120a15] border border-red-900/80 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative animate-in fade-in">
                    <button
                      onClick={() => setSelectedRequest(null)}
                      className="absolute top-4 right-4 p-1.5 rounded-full bg-black text-zinc-400 hover:text-white"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="border-b border-red-950 pb-3">
                      <span className="text-xs font-mono text-zinc-500">Ref: #{selectedRequest.id}</span>
                      <h3 className="font-cinzel text-xl font-bold text-white uppercase mt-0.5">
                        CUSTOMER CONSULTATION DETAILS
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                      <div className="p-4 rounded-xl bg-black/60 border border-zinc-900 space-y-2">
                        <span className="font-cinzel text-red-400 font-bold uppercase tracking-wider block">
                          Customer Details
                        </span>
                        <div>
                          <span className="text-zinc-500 block">Name:</span>
                          <span className="font-bengali font-bold text-sm text-zinc-100">{selectedRequest.fullName}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Phone:</span>
                          <span className="font-mono text-zinc-200">{selectedRequest.phone}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">WhatsApp:</span>
                          <span className="font-mono text-emerald-400">{selectedRequest.whatsapp}</span>
                        </div>
                        {selectedRequest.email && (
                          <div>
                            <span className="text-zinc-500 block">Email:</span>
                            <span className="font-mono text-zinc-300">{selectedRequest.email}</span>
                          </div>
                        )}
                      </div>

                      <div className="p-4 rounded-xl bg-black/60 border border-zinc-900 space-y-2">
                        <span className="font-cinzel text-red-400 font-bold uppercase tracking-wider block">
                          Service Details
                        </span>
                        <div>
                          <span className="text-zinc-500 block">Selected Service:</span>
                          <span className="font-bengali font-bold text-sm text-red-300">{selectedRequest.serviceName}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Category:</span>
                          <span className="font-bengali text-zinc-200">{selectedRequest.problemCategory}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Preferred Time:</span>
                          <span className="font-bengali text-zinc-200">{selectedRequest.preferredTime}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Date Received:</span>
                          <span className="font-mono text-zinc-400">{new Date(selectedRequest.createdAt).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Guru Dakshina Payment Box */}
                    {selectedRequest.transactionId && (
                      <div className="p-4 rounded-xl bg-[#1a0f1c] border border-red-800/80 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-cinzel text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-amber-400" />
                            Guru Dakshina Payment Details
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                              selectedRequest.paymentStatus === 'verified'
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                                : selectedRequest.paymentStatus === 'rejected'
                                ? 'bg-red-950 text-red-400 border border-red-700'
                                : 'bg-amber-950 text-amber-400 border border-amber-700 animate-pulse'
                            }`}
                          >
                            {selectedRequest.paymentStatus || 'pending_verification'}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
                          <div>
                            <span className="text-zinc-500 block">Dakshina Amount:</span>
                            <span className="font-mono text-zinc-100 font-bold text-sm">
                              {selectedRequest.paymentAmount || 151} {selectedRequest.paymentCurrency || 'INR'}
                            </span>
                          </div>
                          <div>
                            <span className="text-zinc-500 block">Payment Method:</span>
                            <span className="font-mono text-zinc-200">
                              {selectedRequest.paymentMethod || 'PhonePe / UPI / Cash'}
                            </span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-zinc-500 block">Transaction ID (TrxID):</span>
                            <span className="font-mono text-emerald-400 font-bold text-sm bg-black px-2 py-0.5 rounded border border-zinc-800 select-all block mt-0.5">
                              {selectedRequest.transactionId}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Customer Message */}
                    <div>
                      <span className="font-cinzel text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                        Customer Message / Problem:
                      </span>
                      <div className="p-4 rounded-xl bg-black/80 border border-zinc-900 text-sm font-bengali text-zinc-200 leading-relaxed whitespace-pre-wrap">
                        {selectedRequest.message}
                      </div>
                    </div>

                    {/* Status Management */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-zinc-900">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-cinzel font-semibold text-zinc-400 uppercase">
                          Update Status:
                        </span>
                        <select
                          value={selectedRequest.status}
                          onChange={(e) =>
                            handleUpdateStatus(selectedRequest.id, e.target.value as ConsultationRequest['status'])
                          }
                          className="px-3 py-1.5 rounded-lg bg-black border border-red-900 text-xs font-semibold text-white focus:outline-none"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>

                      {/* Direct WhatsApp Call/Chat */}
                      <a
                        href={`https://wa.me/${selectedRequest.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                          `Hello ${selectedRequest.fullName}, this is KALAA JADU regarding your consultation request #${selectedRequest.id}.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-cinzel text-xs font-bold uppercase transition-all shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>

                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION: CUSTOMERS (Section 9) */}
          {activeMenu === 'customers' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Customer Database & History
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  সমস্ত আবেদনকারী গ্রাহকের যোগাযোগের তথ্য ও পূর্বের পরামর্শের ইতিহাস।
                </p>
              </div>

              <div className="rounded-2xl border border-red-950/80 overflow-hidden bg-[#0d0811]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#140b17] text-zinc-400 uppercase font-cinzel text-[10px] tracking-wider border-b border-red-950">
                    <tr>
                      <th className="p-3.5">Customer Name</th>
                      <th className="p-3.5">Phone</th>
                      <th className="p-3.5">Email</th>
                      <th className="p-3.5">Total Requests</th>
                      <th className="p-3.5">Last Request</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">History</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900 text-zinc-300">
                    {customers.map((c) => (
                      <tr key={c.id} className="hover:bg-red-950/20">
                        <td className="p-3.5 font-bold font-bengali text-sm text-zinc-100">{c.name}</td>
                        <td className="p-3.5 font-mono text-zinc-400">{c.phone}</td>
                        <td className="p-3.5 font-mono text-zinc-400">{c.email || '—'}</td>
                        <td className="p-3.5 font-mono font-bold text-red-400">{c.requestCount}</td>
                        <td className="p-3.5 font-mono text-zinc-500">
                          {new Date(c.lastRequestDate).toLocaleDateString()}
                        </td>
                        <td className="p-3.5">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-zinc-800 text-zinc-300 uppercase font-mono">
                            {c.status}
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => setSelectedCustomer(c)}
                            className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold cursor-pointer"
                          >
                            View Requests ({c.requestIds.length})
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Customer History Modal */}
              {selectedCustomer && (
                <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
                  <div className="bg-[#120a15] border border-red-900 rounded-2xl max-w-xl w-full p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                      <div>
                        <h4 className="font-cinzel text-lg font-bold text-white uppercase">
                          {selectedCustomer.name} — Order History
                        </h4>
                        <span className="text-xs text-zinc-400 font-mono">
                          {selectedCustomer.phone} • {selectedCustomer.requestCount} Total Consultations
                        </span>
                      </div>
                      <button
                        onClick={() => setSelectedCustomer(null)}
                        className="text-zinc-400 hover:text-white"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3 max-h-[60vh] overflow-y-auto">
                      {requests
                        .filter((r) => selectedCustomer.requestIds.includes(r.id))
                        .map((r) => (
                          <div
                            key={r.id}
                            className="p-3 rounded-xl bg-black border border-zinc-900 space-y-1"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs text-red-400">Request #{r.id}</span>
                              <span className="text-[10px] uppercase font-mono text-zinc-400">
                                {r.status}
                              </span>
                            </div>
                            <div className="font-bengali font-bold text-sm text-zinc-200">
                              {r.serviceName}
                            </div>
                            <p className="text-xs text-zinc-400 font-bengali line-clamp-2">
                              {r.message}
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION: MESSAGES (Section 10) */}
          {activeMenu === 'messages' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Contact Form Messages
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  ওয়েবসাইটের যোগাযোগ ফর্ম থেকে আসা সাধারণ প্রশ্ন ও বার্তা।
                </p>
              </div>

              <div className="space-y-3">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      m.status === 'unread'
                        ? 'bg-[#150a16] border-red-800/80 shadow-[0_0_15px_rgba(220,38,38,0.2)]'
                        : 'bg-[#0f0a12] border-zinc-900'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-bengali font-bold text-base text-zinc-100">{m.name}</span>
                        <span className="text-xs text-zinc-400 font-mono">{m.phone}</span>
                        {m.email && <span className="text-xs text-zinc-500 font-mono">{m.email}</span>}
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={m.status}
                          onChange={(e) =>
                            handleUpdateMessageStatus(m.id, e.target.value as ContactMessage['status'])
                          }
                          className="bg-black border border-zinc-800 text-[11px] rounded px-2 py-1 text-zinc-200"
                        >
                          <option value="unread">Unread</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                          <option value="closed">Closed</option>
                        </select>
                        <button
                          onClick={() => handleDeleteMessage(m.id)}
                          className="p-1 text-red-500 hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {m.subject && (
                      <div className="text-xs font-semibold text-red-400 font-bengali mb-1.5">
                        Subject: {m.subject}
                      </div>
                    )}
                    <p className="text-xs sm:text-sm text-zinc-300 font-bengali leading-relaxed bg-black/40 p-3 rounded-lg border border-zinc-900/60">
                      {m.message}
                    </p>

                    <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
                      <span>Date: {new Date(m.createdAt).toLocaleString()}</span>
                      <a
                        href={`https://wa.me/${m.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                          `Hello ${m.name}, regarding your message to KALAA JADU: `
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-400 hover:underline flex items-center gap-1 font-sans"
                      >
                        <WhatsAppIcon className="w-3 h-3" /> Reply on WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: HOMEPAGE (Section 11) */}
          {activeMenu === 'web-home' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Homepage Content Management
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  Hero ব্যানার, টেক্সট, হেডলাইন ও ভিডিও ইউআরএল পরিবর্তন করুন।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4">
                <h3 className="font-cinzel text-xs font-bold text-red-400 uppercase tracking-widest">
                  Hero Background Image & Artwork
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-4 relative aspect-video rounded-xl overflow-hidden border border-red-900 bg-black">
                    <img
                      src={settings.heroBannerUrl || '/assets/images/hero_guruji_tantra_1790577086688.jpg'}
                      alt="Hero Banner"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-8 space-y-2 text-xs">
                    <label className="text-zinc-300 block font-medium">Hero Background Image URL / Path</label>
                    <input
                      type="text"
                      value={settings.heroBannerUrl || ''}
                      onChange={(e) => setSettings({ ...settings, heroBannerUrl: e.target.value })}
                      placeholder="/assets/images/... or https://"
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-mono text-[11px]"
                    />
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <label className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer text-xs flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload New Banner File</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                setSettings({ ...settings, heroBannerUrl: reader.result as string });
                                showNotification('Hero banner image uploaded');
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <h3 className="font-cinzel text-xs font-bold text-red-400 uppercase tracking-widest pt-2 border-t border-zinc-900">
                  Hero Section Text & Headlines
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-zinc-300 block mb-1">Small Heading / Badge (Bengali)</label>
                    <input
                      type="text"
                      value={settings.heroBadgeBn}
                      onChange={(e) => setSettings({ ...settings, heroBadgeBn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-bengali"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-300 block mb-1">Small Heading / Badge (English)</label>
                    <input
                      type="text"
                      value={settings.heroBadgeEn}
                      onChange={(e) => setSettings({ ...settings, heroBadgeEn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-cinzel"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-zinc-300 block mb-1">Main Heading (White - Bengali)</label>
                    <input
                      type="text"
                      value={settings.heroTitleMainBn}
                      onChange={(e) => setSettings({ ...settings, heroTitleMainBn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-bengali text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-300 block mb-1">Main Red Headline (Dripping Red - Bengali)</label>
                    <input
                      type="text"
                      value={settings.heroTitleRedBn}
                      onChange={(e) => setSettings({ ...settings, heroTitleRedBn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-red-500 font-bengali text-sm font-bold"
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="text-zinc-300 block mb-1">Description / Subtext (Bengali)</label>
                  <textarea
                    rows={3}
                    value={settings.heroSubtextBn}
                    onChange={(e) => setSettings({ ...settings, heroSubtextBn: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-bengali"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-zinc-300 block mb-1">Video Modal Embed URL</label>
                    <input
                      type="text"
                      value={settings.videoUrl}
                      onChange={(e) => setSettings({ ...settings, videoUrl: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-300 block mb-1">Primary CTA Button Label</label>
                    <input
                      type="text"
                      defaultValue="এখনই যোগাযোগ করুন →"
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-bengali"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save Homepage Changes
                </button>
              </div>
            </form>
          )}

          {/* SECTION: TRUST FEATURES (Section 12) */}
          {activeMenu === 'web-trust' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Trust Features (5 Feature Boxes)
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  Hero সেকশনের নিচে প্রদর্শিত ৫টি ভরসার স্তম্ভ ও বিবরণ পরিচালনা।
                </p>
              </div>

              <div className="space-y-4">
                {settings.trustBoxes.map((box, idx) => (
                  <div
                    key={box.id || idx}
                    className="p-5 rounded-2xl bg-[#0f0a13] border border-red-950/80 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs"
                  >
                    <div>
                      <label className="text-zinc-400 block mb-1 font-cinzel">Title (Bengali)</label>
                      <input
                        type="text"
                        value={box.titleBn}
                        onChange={(e) => {
                          const updated = [...settings.trustBoxes];
                          updated[idx].titleBn = e.target.value;
                          setSettings({ ...settings, trustBoxes: updated });
                        }}
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-bengali font-bold"
                      />
                    </div>

                    <div>
                      <label className="text-zinc-400 block mb-1 font-cinzel">Subtitle (Bengali)</label>
                      <input
                        type="text"
                        value={box.subtitleBn}
                        onChange={(e) => {
                          const updated = [...settings.trustBoxes];
                          updated[idx].subtitleBn = e.target.value;
                          setSettings({ ...settings, trustBoxes: updated });
                        }}
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-bengali"
                      />
                    </div>

                    <div>
                      <label className="text-zinc-400 block mb-1 font-cinzel">Icon Type</label>
                      <select
                        value={box.icon}
                        onChange={(e) => {
                          const updated = [...settings.trustBoxes];
                          updated[idx].icon = e.target.value as any;
                          setSettings({ ...settings, trustBoxes: updated });
                        }}
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100"
                      >
                        <option value="shield">Shield (গোপনীয়তা)</option>
                        <option value="temple">Temple (অভিজ্ঞ গুরুজি)</option>
                        <option value="trident">Trident (সিদ্ধ মন্ত্র)</option>
                        <option value="support">Support (২৪/৭ সহায়তা)</option>
                        <option value="guarantee">Guarantee (নিশ্চিত দিশা)</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save Trust Features
                </button>
              </div>
            </form>
          )}

          {/* SECTION: ABOUT GURUJI (Section 17) */}
          {activeMenu === 'web-about' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  About Guruji Management
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  গুরুজির ছবি, অভিজ্ঞতা, পরিচয় ও দর্শনের বিবরণ সম্পাদনা।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4">
                <div className="flex flex-col sm:flex-row items-center gap-5 pb-3 border-b border-zinc-900">
                  <div className="w-28 h-36 shrink-0 rounded-xl overflow-hidden border border-red-900 shadow-md bg-black">
                    <img
                      src={settings.gurujiPhotoUrl || '/assets/images/guruji_portrait_1790577120687.jpg'}
                      alt="Guruji"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-2 text-xs w-full">
                    <label className="text-zinc-300 block font-medium">Guruji Portrait Image URL / Path</label>
                    <input
                      type="text"
                      value={settings.gurujiPhotoUrl || ''}
                      onChange={(e) => setSettings({ ...settings, gurujiPhotoUrl: e.target.value })}
                      placeholder="/assets/images/... or https://"
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-mono text-[11px]"
                    />
                    <label className="inline-flex px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer text-xs items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Portrait File</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setSettings({ ...settings, gurujiPhotoUrl: reader.result as string });
                              showNotification('Guruji portrait image uploaded');
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="text-xs space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-zinc-300 block mb-1">Guruji Title (Bengali)</label>
                      <input
                        type="text"
                        value={settings.gurujiTitleBn || ''}
                        onChange={(e) => setSettings({ ...settings, gurujiTitleBn: e.target.value })}
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-bengali font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-zinc-300 block mb-1">Guruji Title (English)</label>
                      <input
                        type="text"
                        value={settings.gurujiTitleEn || ''}
                        onChange={(e) => setSettings({ ...settings, gurujiTitleEn: e.target.value })}
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-cinzel"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-zinc-300 block mb-1">Experience & Lineage (Bengali)</label>
                      <input
                        type="text"
                        value={settings.gurujiExperienceBn || ''}
                        onChange={(e) => setSettings({ ...settings, gurujiExperienceBn: e.target.value })}
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-bengali"
                      />
                    </div>
                    <div>
                      <label className="text-zinc-300 block mb-1">Experience & Lineage (English)</label>
                      <input
                        type="text"
                        value={settings.gurujiExperienceEn || ''}
                        onChange={(e) => setSettings({ ...settings, gurujiExperienceEn: e.target.value })}
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-cinzel"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-zinc-300 block mb-1">Guruji Sacred Quote (Bengali)</label>
                    <input
                      type="text"
                      value={settings.gurujiQuoteBn || ''}
                      onChange={(e) => setSettings({ ...settings, gurujiQuoteBn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-bengali"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-300 block mb-1">Guruji Biography & Mission (Bengali)</label>
                    <textarea
                      rows={4}
                      value={settings.gurujiBioBn || ''}
                      onChange={(e) => setSettings({ ...settings, gurujiBioBn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-bengali text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save Guruji Profile
                </button>
              </div>
            </form>
          )}

          {/* SECTION: SERVICES MANAGEMENT (Section 13, 14, 15, 16) */}
          {activeMenu === 'web-services' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                    Services Catalog Management
                  </h2>
                  <p className="text-xs text-zinc-400 font-bengali">
                    ৮টি প্রধান তান্ত্রিক সেবা পরিচালনা, নতুন সেবা সংযোজন ও বিবরণ সম্পাদন।
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingService({
                      id: `svc-${Date.now()}`,
                      slug: 'custom-service',
                      titleBn: 'নতুন সেবা',
                      titleEn: 'New Service',
                      subtitleBn: 'সেবার সংক্ষিপ্ত পরিচিতি',
                      subtitleEn: 'Service subtitle',
                      shortDescBn: 'সংক্ষিপ্ত বিবরণ',
                      shortDescEn: 'Short description',
                      fullDescBn: 'বিস্তারিত তান্ত্রিক বিবরণ',
                      fullDescEn: 'Full spiritual description',
                      category: 'love',
                      image: '/assets/images/services_grid_banner_1790577109537.jpg',
                      published: true,
                      order: services.length + 1,
                      benefitsBn: ['সমস্যা থেকে মুক্তি', 'স্থায়ী কল্যাণ'],
                      benefitsEn: ['Relief', 'Protection'],
                      processBn: ['১. কুণ্ডলী বিচার', '২. যজ্ঞ সংকল্প'],
                      processEn: ['1. Horoscope audit', '2. Yajna sankalp'],
                      faqs: [],
                    });
                    setIsAddingService(true);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-800 hover:bg-red-700 text-white text-xs font-cinzel font-bold tracking-wider uppercase cursor-pointer shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Add Service</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((svc) => (
                  <div
                    key={svc.id}
                    className="p-5 rounded-2xl bg-[#0f0a13] border border-red-950 flex flex-col justify-between"
                  >
                    <div className="flex gap-4 items-start">
                      <img
                        src={svc.image}
                        alt=""
                        className="w-20 h-20 rounded-xl object-cover bg-black border border-zinc-800 shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bengali font-bold text-base text-zinc-100">
                            {svc.titleBn}
                          </h4>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                              svc.published
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {svc.published ? 'Published' : 'Hidden'}
                          </span>
                        </div>
                        <div className="text-xs text-zinc-400 font-cinzel">{svc.titleEn}</div>
                        <p className="text-xs text-zinc-400 font-bengali mt-1.5 line-clamp-2">
                          {svc.subtitleBn}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between">
                      <span className="text-[11px] text-zinc-500 font-mono">
                        Category: {svc.category} • Order: #{svc.order}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleTogglePublishService(svc.id)}
                          className="p-1.5 rounded bg-black/60 text-zinc-400 hover:text-white"
                          title={svc.published ? 'Hide' : 'Publish'}
                        >
                          {svc.published ? (
                            <Eye className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <EyeOff className="w-4 h-4 text-zinc-500" />
                          )}
                        </button>
                        <button
                          onClick={() => {
                            setEditingService(svc);
                            setIsAddingService(false);
                          }}
                          className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteService(svc.id)}
                          className="p-1.5 rounded text-red-500 hover:bg-red-950"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Service Add / Edit Modal */}
              {editingService && (
                <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
                  <div className="bg-[#120a15] border border-red-900 rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[85vh] overflow-y-auto">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                      <h4 className="font-cinzel text-lg font-bold text-white uppercase">
                        {isAddingService ? 'Add New Service' : `Edit: ${editingService.titleBn}`}
                      </h4>
                      <button
                        onClick={() => setEditingService(null)}
                        className="text-zinc-400 hover:text-white"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="text-zinc-300 block mb-1">Bengali Title *</label>
                        <input
                          type="text"
                          required
                          value={editingService.titleBn}
                          onChange={(e) =>
                            setEditingService({ ...editingService, titleBn: e.target.value })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali text-sm font-bold"
                        />
                      </div>
                      <div>
                        <label className="text-zinc-300 block mb-1">English Title *</label>
                        <input
                          type="text"
                          required
                          value={editingService.titleEn}
                          onChange={(e) =>
                            setEditingService({ ...editingService, titleEn: e.target.value })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-cinzel"
                        />
                      </div>
                    </div>

                    <div className="text-xs">
                      <label className="text-zinc-300 block mb-1">Subtitle (Bengali)</label>
                      <input
                        type="text"
                        value={editingService.subtitleBn}
                        onChange={(e) =>
                          setEditingService({ ...editingService, subtitleBn: e.target.value })
                        }
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali"
                      />
                    </div>

                    <div className="text-xs">
                      <label className="text-zinc-300 block mb-1">Full Description (Bengali)</label>
                      <textarea
                        rows={3}
                        value={editingService.fullDescBn}
                        onChange={(e) =>
                          setEditingService({ ...editingService, fullDescBn: e.target.value })
                        }
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali"
                      />
                    </div>

                    <div className="text-xs space-y-2">
                      <label className="text-zinc-300 block font-medium">Service Image (ছবি ও আপলোড)</label>
                      <div className="flex items-center gap-3">
                        {editingService.image && (
                          <div className="w-16 h-16 rounded-lg bg-black border border-red-900/60 overflow-hidden shrink-0">
                            <img
                              src={editingService.image}
                              alt="Service Preview"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1 space-y-2">
                          <input
                            type="text"
                            value={editingService.image}
                            onChange={(e) =>
                              setEditingService({ ...editingService, image: e.target.value })
                            }
                            placeholder="/assets/images/... or https://"
                            className="w-full p-2 bg-black border border-zinc-800 rounded text-zinc-100 font-mono text-[11px]"
                          />
                          <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-950/70 hover:bg-red-900 border border-red-700/80 text-white text-xs font-semibold cursor-pointer transition-colors">
                            <Upload className="w-3.5 h-3.5 text-red-400" />
                            <span>Upload New Image File</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    setEditingService({
                                      ...editingService,
                                      image: reader.result as string,
                                    });
                                    showNotification('Image uploaded successfully for this service');
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="text-zinc-300 block mb-1">Category</label>
                        <select
                          value={editingService.category}
                          onChange={(e) =>
                            setEditingService({
                              ...editingService,
                              category: e.target.value as any,
                            })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                        >
                          <option value="love">Love & Relationship</option>
                          <option value="vashikaran">Vashikaran</option>
                          <option value="business">Business & Wealth</option>
                          <option value="protection">Protection & Shields</option>
                          <option value="career">Career & Job</option>
                          <option value="life">Health & Vitality</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setEditingService(null)}
                        className="px-4 py-2 rounded-lg bg-zinc-800 text-xs text-zinc-300"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveService(editingService)}
                        className="glow-red-button px-6 py-2 rounded-lg text-white font-cinzel text-xs font-bold uppercase tracking-wider"
                      >
                        Save Service
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION: TESTIMONIALS (Section 18) */}
          {activeMenu === 'web-testimonials' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                    Customer Testimonials
                  </h2>
                  <p className="text-xs text-zinc-400 font-bengali">
                    গ্রাহকদের সৎ মতামত ও ৫ তারকা রিভিউ পরিচালনা।
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingTestimonial({
                      id: `test-${Date.now()}`,
                      nameBn: 'নতুন ক্লায়েন্ট',
                      nameEn: 'New Client',
                      locationBn: 'কলকাতা, পশ্চিমবঙ্গ',
                      locationEn: 'Kolkata, WB',
                      reviewBn: '“গুরুজির আশীর্বাদে আমার বহুদিনের সমস্যা দূর হয়েছে।”',
                      reviewEn: '"My longstanding issue was resolved with Guruji’s divine rites."',
                      serviceBn: 'তন্ত্র সাধনা',
                      serviceEn: 'Tantra Consultation',
                      rating: 5,
                      date: 'Today',
                      published: true,
                    });
                    setIsAddingTestimonial(true);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-800 hover:bg-red-700 text-white text-xs font-cinzel font-bold tracking-wider uppercase cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Add Testimonial</span>
                </button>
              </div>

              <div className="space-y-3">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="p-5 rounded-2xl bg-[#0f0a13] border border-red-950 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bengali font-bold text-base text-zinc-100">
                          {t.nameBn}
                        </span>
                        <span className="text-xs text-zinc-400 font-sans">({t.nameEn})</span>
                        <span className="text-xs text-red-500 font-mono">
                          ★ {t.rating} Stars
                        </span>
                        <span className="text-xs text-zinc-500 font-mono">({t.serviceBn})</span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 font-bengali mt-1.5 italic">
                        {t.reviewBn}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleTogglePublishTestimonial(t.id)}
                        className="p-1.5 rounded bg-black/60 text-zinc-400 hover:text-white"
                        title={t.published ? 'Published' : 'Hidden'}
                      >
                        {t.published ? (
                          <Eye className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-zinc-500" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDeleteTestimonial(t.id)}
                        className="p-1.5 rounded text-red-500 hover:bg-red-950"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add/Edit Modal */}
              {editingTestimonial && (
                <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
                  <div className="bg-[#120a15] border border-red-900 rounded-2xl max-w-lg w-full p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                      <h4 className="font-cinzel text-lg font-bold text-white uppercase">
                        {isAddingTestimonial ? 'Add Testimonial' : 'Edit Testimonial'}
                      </h4>
                      <button
                        onClick={() => setEditingTestimonial(null)}
                        className="text-zinc-400 hover:text-white"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="text-zinc-300 block mb-1">Customer Name (Bengali)</label>
                        <input
                          type="text"
                          value={editingTestimonial.nameBn}
                          onChange={(e) =>
                            setEditingTestimonial({ ...editingTestimonial, nameBn: e.target.value })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali text-sm font-bold"
                        />
                      </div>

                      <div>
                        <label className="text-zinc-300 block mb-1">Customer Review Quote (Bengali)</label>
                        <textarea
                          rows={3}
                          value={editingTestimonial.reviewBn}
                          onChange={(e) =>
                            setEditingTestimonial({ ...editingTestimonial, reviewBn: e.target.value })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-zinc-300 block mb-1">Service Tag</label>
                          <input
                            type="text"
                            value={editingTestimonial.serviceBn}
                            onChange={(e) =>
                              setEditingTestimonial({
                                ...editingTestimonial,
                                serviceBn: e.target.value,
                              })
                            }
                            className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali"
                          />
                        </div>

                        <div>
                          <label className="text-zinc-300 block mb-1">Location</label>
                          <input
                            type="text"
                            value={editingTestimonial.locationBn}
                            onChange={(e) =>
                              setEditingTestimonial({
                                ...editingTestimonial,
                                locationBn: e.target.value,
                              })
                            }
                            className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setEditingTestimonial(null)}
                        className="px-4 py-2 rounded bg-zinc-800 text-xs text-zinc-300"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveTestimonial(editingTestimonial)}
                        className="glow-red-button px-6 py-2 rounded text-white font-cinzel text-xs font-bold uppercase tracking-wider"
                      >
                        Save Testimonial
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION: PROOF / CTA (Section 19) */}
          {activeMenu === 'web-cta' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Proof & CTA Section Management
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  “প্রমাণ সহ সমাধান” ব্যানার, ব্যাকগ্রাউন্ড ও বিবরণ নিয়ন্ত্রণ।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pb-3 border-b border-zinc-900">
                  <div className="md:col-span-4 relative aspect-video rounded-xl overflow-hidden border border-red-900 bg-black">
                    <img
                      src={settings.proofBannerUrl || '/assets/images/altar_proof_banner_1790577099294.jpg'}
                      alt="Proof Altar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-8 space-y-2 text-xs">
                    <label className="text-zinc-300 block font-medium">Altar Proof Background Image URL / Path</label>
                    <input
                      type="text"
                      value={settings.proofBannerUrl || ''}
                      onChange={(e) => setSettings({ ...settings, proofBannerUrl: e.target.value })}
                      placeholder="/assets/images/... or https://"
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-100 font-mono text-[11px]"
                    />
                    <label className="inline-flex px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer text-xs items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Altar Background File</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setSettings({ ...settings, proofBannerUrl: reader.result as string });
                              showNotification('Proof banner background uploaded');
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-zinc-300 block mb-1">Main Heading (Bengali)</label>
                    <input
                      type="text"
                      value={settings.proofTitleBn || ''}
                      onChange={(e) => setSettings({ ...settings, proofTitleBn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-red-500 font-bengali font-bold text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-300 block mb-1">Main Heading (English)</label>
                    <input
                      type="text"
                      value={settings.proofTitleEn || ''}
                      onChange={(e) => setSettings({ ...settings, proofTitleEn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-cinzel text-sm"
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="text-zinc-300 block mb-1">Description (Bengali)</label>
                  <textarea
                    rows={3}
                    value={settings.proofDescBn || ''}
                    onChange={(e) => setSettings({ ...settings, proofDescBn: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali text-sm"
                  />
                </div>

                <div className="text-xs">
                  <label className="text-zinc-300 block mb-1">Description (English)</label>
                  <textarea
                    rows={3}
                    value={settings.proofDescEn || ''}
                    onChange={(e) => setSettings({ ...settings, proofDescEn: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-cinzel text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save CTA Section
                </button>
              </div>
            </form>
          )}

          {/* SECTION: CONTACT INFO (Section 20) */}
          {activeMenu === 'web-contact' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Contact Information Management
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  ফোন, হোয়াটসঅ্যাপ, ইমেইল, তারাপীঠ/কলকাতা আশ্রমের ঠিকানা ও গুগল ম্যাপ নিয়ন্ত্রণ।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-300 block mb-1">Phone Helpline Number</label>
                    <input
                      type="text"
                      value={settings.phone}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-300 block mb-1">WhatsApp Direct Number</label>
                    <input
                      type="text"
                      value={settings.whatsappNumber}
                      onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-300 block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={settings.email}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-300 block mb-1">Working Hours (Bengali)</label>
                    <input
                      type="text"
                      value={settings.workingHoursBn}
                      onChange={(e) => setSettings({ ...settings, workingHoursBn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Sanctum / Office Address (Bengali)</label>
                  <textarea
                    rows={2}
                    value={settings.addressBn}
                    onChange={(e) => setSettings({ ...settings, addressBn: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Google Maps Embed URL</label>
                  <input
                    type="text"
                    value={settings.mapEmbedUrl}
                    onChange={(e) => setSettings({ ...settings, mapEmbedUrl: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono text-[11px]"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save Contact Information
                </button>
              </div>
            </form>
          )}

          {/* SECTION: FOOTER (Section 24) */}
          {activeMenu === 'web-footer' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Footer Management
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  কপিরাইট, ফুটার লোগো, ট্যাগলাইন ও ডিসক্লেইমার কনফিগারেশন।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4 text-xs">
                <div>
                  <label className="text-zinc-300 block mb-1">Tagline Under Footer Logo</label>
                  <input
                    type="text"
                    value={settings.footerTagline || ''}
                    onChange={(e) => setSettings({ ...settings, footerTagline: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-cinzel"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Copyright Statement</label>
                  <input
                    type="text"
                    value={settings.copyrightText || ''}
                    onChange={(e) => setSettings({ ...settings, copyrightText: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-cinzel"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Disclaimer Text (Bengali)</label>
                  <textarea
                    rows={3}
                    value={settings.disclaimerText || ''}
                    onChange={(e) => setSettings({ ...settings, disclaimerText: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save Footer Settings
                </button>
              </div>
            </form>
          )}

          {/* SECTION: MEDIA LIBRARY (Section 25) */}
          {activeMenu === 'web-media' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                    Central Media Library
                  </h2>
                  <p className="text-xs text-zinc-400 font-bengali">
                    ওয়েবসাইটে ব্যবহৃত সকল ছবি ও ব্যানার পরিচালনা ও URL কপি করুন।
                  </p>
                </div>
                <button
                  onClick={() => setIsAddingMedia(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-800 hover:bg-red-700 text-white text-xs font-cinzel font-bold tracking-wider uppercase cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>+ Upload / Add Media</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {mediaList.map((m) => (
                  <div
                    key={m.id}
                    className="p-3 rounded-2xl bg-[#0f0a13] border border-red-950 flex flex-col justify-between group"
                  >
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-black mb-2 border border-zinc-900">
                      <img
                        src={m.url}
                        alt={m.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 border border-zinc-800 text-[9px] uppercase font-cinzel text-red-300">
                        {m.category}
                      </span>
                    </div>

                    <div>
                      <div className="font-semibold text-xs text-zinc-200 line-clamp-1">{m.title}</div>
                      <div className="font-mono text-[10px] text-zinc-500 truncate mt-0.5">{m.url}</div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-zinc-900 flex items-center justify-between">
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(m.url);
                          setCopiedUrl(m.id);
                          setTimeout(() => setCopiedUrl(''), 2000);
                        }}
                        className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white"
                      >
                        {copiedUrl === m.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedUrl === m.id ? 'Copied' : 'Copy URL'}</span>
                      </button>

                      <button
                        onClick={() => handleDeleteMedia(m.id)}
                        className="text-red-500 hover:text-red-400 p-1"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Media Modal */}
              {isAddingMedia && (
                <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
                  <form
                    onSubmit={handleAddMedia}
                    className="bg-[#120a15] border border-red-900 rounded-2xl max-w-md w-full p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                      <h4 className="font-cinzel text-lg font-bold text-white uppercase">
                        Add New Media Asset
                      </h4>
                      <button
                        type="button"
                        onClick={() => setIsAddingMedia(false)}
                        className="text-zinc-400 hover:text-white"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="text-zinc-300 block mb-1">Image Title</label>
                        <input
                          type="text"
                          required
                          value={newMediaForm.title}
                          onChange={(e) => setNewMediaForm({ ...newMediaForm, title: e.target.value })}
                          placeholder="e.g. New Hero Banner Image"
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                        />
                      </div>

                      <div>
                        <label className="text-zinc-300 block mb-1">Image URL / File Path</label>
                        <input
                          type="text"
                          required
                          value={newMediaForm.url}
                          onChange={(e) => setNewMediaForm({ ...newMediaForm, url: e.target.value })}
                          placeholder="/assets/images/... or https://"
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono text-[11px]"
                        />
                      </div>

                      <div>
                        <label className="text-zinc-300 block mb-1">Category</label>
                        <select
                          value={newMediaForm.category}
                          onChange={(e) => setNewMediaForm({ ...newMediaForm, category: e.target.value })}
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                        >
                          <option value="hero">Hero Images</option>
                          <option value="service">Service Images</option>
                          <option value="guruji">Guruji Images</option>
                          <option value="testimonials">Testimonials</option>
                          <option value="logo">Logo</option>
                          <option value="background">Backgrounds</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setIsAddingMedia(false)}
                        className="px-4 py-2 rounded bg-zinc-800 text-xs text-zinc-300"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="glow-red-button px-6 py-2 rounded text-white font-cinzel text-xs font-bold uppercase tracking-wider"
                      >
                        Add Asset
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* SECTION: GURU DAKSHINA & QR PAYMENT (Prompt Feature 3) */}
          {activeMenu === 'set-payment' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-amber-500" />
                  Guru Dakshina & QR Payment Setup (গুরুদক্ষিণা)
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  পবিত্র গুরুদক্ষিণা ফি (যেমন: ১৫১ INR), পেমেন্ট QR কোড ছবি আপলোড ও অ্যাকাউন্ট ডিটেইলস পরিচালনা।
                </p>
              </div>

              {/* Fixed Dakshina Amount & Currency */}
              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4 text-xs">
                <h3 className="font-cinzel text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-amber-500" />
                  Fixed Dakshina Amount & Currency
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-300 block mb-1">Fixed Dakshina Amount (নির্ধারিত অঙ্ক) *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={settings.guruDakshinaAmount || 151}
                      onChange={(e) =>
                        setSettings({ ...settings, guruDakshinaAmount: Number(e.target.value) || 151 })
                      }
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono text-sm font-bold focus:border-red-600"
                    />
                    <p className="text-[11px] text-zinc-500 mt-1 font-bengali">
                      প্রম্পট স্পেসিফিকেশন অনুযায়ী নির্ধারিত অঙ্ক ১৫১ সেট করা আছে।
                    </p>
                  </div>

                  <div>
                    <label className="text-zinc-300 block mb-1">Target Currency (মুদ্রা) *</label>
                    <input
                      type="text"
                      required
                      value={settings.guruDakshinaCurrency || 'INR'}
                      onChange={(e) => setSettings({ ...settings, guruDakshinaCurrency: e.target.value })}
                      placeholder="e.g. INR"
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono text-sm focus:border-red-600"
                    />
                    <p className="text-[11px] text-zinc-500 mt-1 font-bengali">
                      নির্ধারিত মুদ্রা 'INR' (₹) সেট করুন।
                    </p>
                  </div>
                </div>
              </div>

              {/* Dynamic QR Code Image Upload & Preview */}
              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4 text-xs">
                <h3 className="font-cinzel text-xs font-bold text-red-400 uppercase tracking-widest flex items-center gap-1.5">
                  <QrCode className="w-4 h-4 text-red-500" />
                  Official Payment QR Code Image
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-4 flex flex-col items-center text-center">
                    <div className="p-2 rounded-2xl bg-white border-2 border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.3)] max-w-[180px] w-full">
                      <img
                        src={settings.guruDakshinaQrUrl || '/assets/images/guru_dakshina_qr_1790579690317.jpg'}
                        alt="Current Guru Dakshina QR Code"
                        className="w-full aspect-square object-contain"
                      />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 mt-1.5">
                      Current QR Code Displayed on Site
                    </span>
                  </div>

                  <div className="sm:col-span-8 space-y-3">
                    <div>
                      <label className="text-zinc-300 block mb-1">QR Code Image URL / File Path</label>
                      <input
                        type="text"
                        value={settings.guruDakshinaQrUrl || ''}
                        onChange={(e) => setSettings({ ...settings, guruDakshinaQrUrl: e.target.value })}
                        placeholder="/assets/images/... or https://"
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono text-[11px]"
                      />
                    </div>

                    <div>
                      <label className="inline-flex px-4 py-2 rounded-xl bg-red-900/80 hover:bg-red-800 border border-red-700 text-white cursor-pointer text-xs font-semibold items-center gap-2 transition-all">
                        <Upload className="w-4 h-4" />
                        <span>Upload New QR Code Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                setSettings({ ...settings, guruDakshinaQrUrl: reader.result as string });
                                showNotification('New payment QR code image uploaded');
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                      <p className="text-[11px] text-zinc-400 mt-1 font-bengali">
                        আপনার PhonePe / Google Pay / Paytm / Any UPI QR কোডের যেকোনো ছবি সরাসরি আপলোড করতে পারবেন।
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Payment Accounts & Instructions */}
              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4 text-xs">
                <h3 className="font-cinzel text-xs font-bold text-zinc-300 uppercase tracking-widest">
                  Payment Accounts & Submission Instructions
                </h3>

                <div>
                  <label className="text-zinc-300 block mb-1">
                    Official Payment Accounts (Cash / PhonePe / Google Pay / Paytm / Another UPI)
                  </label>
                  <textarea
                    rows={2}
                    value={settings.paymentAccountDetails || ''}
                    onChange={(e) => setSettings({ ...settings, paymentAccountDetails: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono text-xs"
                    placeholder="Google Pay / PhonePe / Paytm: 9876543210 | UPI ID: kalaajadu@upi | Cash Accepted"
                  />
                  <p className="text-[11px] text-zinc-500 mt-1">
                    This account info is displayed beside the QR code with a one-click copy button.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-300 block mb-1">Payment Instructions (Bengali)</label>
                    <textarea
                      rows={3}
                      value={settings.paymentInstructionsBn || ''}
                      onChange={(e) => setSettings({ ...settings, paymentInstructionsBn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-300 block mb-1">Payment Instructions (English)</label>
                    <textarea
                      rows={3}
                      value={settings.paymentInstructionsEn || ''}
                      onChange={(e) => setSettings({ ...settings, paymentInstructionsEn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-cinzel text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer shadow-[0_0_25px_rgba(220,38,38,0.5)]"
                >
                  Save Guru Dakshina Settings
                </button>
              </div>
            </form>
          )}

          {/* SECTION: GENERAL SETTINGS (Section 26 & 29) */}
          {activeMenu === 'set-general' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  General Website Settings
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  ওয়েবসাইট নাম, ট্যাগলাইন, প্রাথমিক থিম ও ব্র্যান্ডিং নিয়ন্ত্রণ।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4 text-xs">
                <div>
                  <label className="text-zinc-300 block mb-1">Website Brand Name</label>
                  <input
                    type="text"
                    value={settings.websiteName}
                    onChange={(e) => setSettings({ ...settings, websiteName: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-cinzel text-sm font-bold"
                  />
                </div>

                {/* Logo Image & Upload */}
                <div className="pt-2 border-t border-zinc-900">
                  <label className="text-zinc-300 block mb-1.5 font-medium">Website Logo (Insignia / Trishul Seal)</label>
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-black border border-red-900 flex items-center justify-center p-2 shrink-0">
                      {settings.logoUrl ? (
                        <img
                          src={settings.logoUrl}
                          alt="Logo"
                          className="w-full h-full object-contain filter drop-shadow-[0_0_6px_rgba(220,38,38,0.5)]"
                        />
                      ) : (
                        <TridentLogo className="w-8 h-10 text-red-600" />
                      )}
                    </div>
                    <div className="w-full space-y-2">
                      <input
                        type="text"
                        value={settings.logoUrl || ''}
                        onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                        placeholder="/assets/images/... or https://"
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono text-[11px]"
                      />
                      <label className="inline-flex px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer text-xs items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Custom Logo Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                setSettings({ ...settings, logoUrl: reader.result as string });
                                showNotification('Logo image uploaded');
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-300 block mb-1">Tagline (Bengali)</label>
                    <input
                      type="text"
                      value={settings.taglineBn}
                      onChange={(e) => setSettings({ ...settings, taglineBn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-300 block mb-1">Tagline (English)</label>
                    <input
                      type="text"
                      value={settings.taglineEn}
                      onChange={(e) => setSettings({ ...settings, taglineEn: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-cinzel"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save General Settings
                </button>
              </div>

              {/* WordPress Theme Deployment Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-red-950/60 via-[#180a1c] to-red-950/60 border border-red-700/80 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest block">
                      DEPLOYMENT ARTIFACT
                    </span>
                    <h3 className="font-cinzel text-base font-bold text-white tracking-wide">
                      WordPress Theme Package (Upload & Deploy)
                    </h3>
                    <p className="text-xs text-zinc-300 font-bengali mt-0.5">
                      এই সম্পূর্ণ ওয়েবসাইটটি ওয়ার্ডপ্রেস থিম (.ZIP) হিসেবে প্রস্তুত করা হয়েছে। সরাসরি ডাউনলোড করে ওয়ার্ডপ্রেসে আপলোড করতে পারবেন।
                    </p>
                  </div>

                  <a
                    href="/kalaajadu-theme.zip"
                    download="kalaajadu-theme.zip"
                    className="glow-red-button px-5 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.5)] cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-amber-400" />
                    <span>Download kalaajadu-theme.zip</span>
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-black/70 border border-zinc-800 text-xs space-y-2 text-zinc-300 font-sans">
                  <div className="font-bold text-white font-cinzel text-[11px] uppercase tracking-wider">
                    How to install on WordPress:
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-zinc-300 text-[11px] leading-relaxed">
                    <li>Download <code className="text-amber-400 font-mono">kalaajadu-theme.zip</code> using the button above.</li>
                    <li>Go to your WordPress Admin dashboard: <code className="text-zinc-400 font-mono">Appearance → Themes → Add New Theme → Upload Theme</code>.</li>
                    <li>Upload <code className="text-amber-400 font-mono">kalaajadu-theme.zip</code> and click <strong>Install Now</strong>, then click <strong>Activate</strong>.</li>
                    <li>In WP Admin, visit <code className="text-zinc-400 font-mono">Settings → Permalinks</code>, choose <strong>Post name</strong>, and click <strong>Save Changes</strong>.</li>
                  </ol>
                </div>
              </div>
            </form>
          )}

          {/* SECTION: WHATSAPP SETTINGS (Section 22) */}
          {activeMenu === 'set-whatsapp' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  WhatsApp Direct Integration
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  হোয়াটসঅ্যাপ নম্বর, ডিফল্ট মেসেজ ও ফ্লোটিং বাটন সক্রিয়/নিষ্ক্রিয়করণ।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-300 block mb-1">WhatsApp Number *</label>
                    <input
                      type="text"
                      value={settings.whatsappNumber}
                      onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-300 block mb-1">Floating WhatsApp Button</label>
                    <select
                      value={settings.enableFloatingWhatsApp ? 'yes' : 'no'}
                      onChange={(e) =>
                        setSettings({ ...settings, enableFloatingWhatsApp: e.target.value === 'yes' })
                      }
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                    >
                      <option value="yes">Enabled (Visible on public site)</option>
                      <option value="no">Disabled (Hidden)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Default Pre-filled Message</label>
                  <textarea
                    rows={3}
                    value={settings.whatsappDefaultMsg}
                    onChange={(e) => setSettings({ ...settings, whatsappDefaultMsg: e.target.value })}
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                  />
                  <p className="text-[11px] text-zinc-500 mt-1">
                    When visitors click "Chat Now", WhatsApp will open with this message automatically typed.
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save WhatsApp Configuration
                </button>
              </div>
            </form>
          )}

          {/* SECTION: SOCIAL MEDIA (Section 23) */}
          {activeMenu === 'set-social' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Social Media Links
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  ফেসবুক, ইনস্টাগ্রাম ও ইউটিউব লিংক। কোনো ইউআরএল ফাঁকা থাকলে আইকন স্বয়ংক্রিয়ভাবে লুকিয়ে যাবে।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4 text-xs">
                <div>
                  <label className="text-zinc-300 block mb-1">Facebook Page URL</label>
                  <input
                    type="url"
                    value={settings.facebookUrl}
                    onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                    placeholder="https://facebook.com/yourpage"
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Instagram URL</label>
                  <input
                    type="url"
                    value={settings.instagramUrl}
                    onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                    placeholder="https://instagram.com/yourhandle"
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">YouTube Channel URL</label>
                  <input
                    type="url"
                    value={settings.youtubeUrl}
                    onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
                    placeholder="https://youtube.com/@channel"
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save Social Links
                </button>
              </div>
            </form>
          )}

          {/* SECTION: SEO (Section 27) */}
          {activeMenu === 'set-seo' && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Search Engine Optimization (SEO) & OpenGraph
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  গুগল সার্চ ও সোশ্যাল মিডিয়া শেয়ার কার্ডের মেটাডাটা কনফিগারেশন।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4 text-xs">
                <div>
                  <label className="text-zinc-300 block mb-1">Meta Title</label>
                  <input
                    type="text"
                    defaultValue="KALAA JADU - Tantra, Mantra & Spiritual Consultation"
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Meta Description</label>
                  <textarea
                    rows={3}
                    defaultValue="Premium Tantra, Mantra & Spiritual consultation website offering solutions for love, marriage, business, career and life guidance with 100% confidentiality."
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-300 block mb-1">Keywords</label>
                    <input
                      type="text"
                      defaultValue="kalaa jadu, tantra mantra, vashikaran, black magic removal, tarapith tantrik, kamakhya"
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-300 block mb-1">OpenGraph Share Image URL</label>
                    <input
                      type="text"
                      defaultValue="/assets/images/hero_guruji_tantra_1790577086688.jpg"
                      className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono text-[11px]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => showNotification('SEO metadata updated')}
                  className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save SEO Settings
                </button>
              </div>
            </div>
          )}

          {/* SECTION: ADMIN ACCOUNT (Section 28) */}
          {activeMenu === 'set-account' && (
            <div className="space-y-6 max-w-xl">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Admin Account Credentials
                </h2>
                <p className="text-xs text-zinc-400 font-bengali">
                  এডমিন আইডি এবং পাসওয়ার্ড পরিবর্তন করুন। নতুন পাসওয়ার্ড সার্ভারে হ্যাশ আকারে সুরক্ষিত থাকবে।
                </p>
              </div>

              {accountStatus && (
                <div
                  className={`p-4 rounded-xl text-xs flex items-center gap-2 ${
                    accountStatus.type === 'success'
                      ? 'bg-emerald-950/80 border border-emerald-700 text-emerald-200'
                      : 'bg-red-950/80 border border-red-700 text-red-200'
                  }`}
                >
                  {accountStatus.type === 'success' ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <X className="w-4 h-4 text-red-400" />
                  )}
                  <span>{accountStatus.msg}</span>
                </div>
              )}

              <form onSubmit={handleUpdateAdminAccount} className="p-6 rounded-2xl bg-[#0f0a13] border border-red-950/80 space-y-4 text-xs">
                <div>
                  <label className="text-zinc-300 block mb-1 font-cinzel">Current Admin ID *</label>
                  <input
                    type="text"
                    required
                    value={accountForm.currentAdminId}
                    onChange={(e) => setAccountForm({ ...accountForm, currentAdminId: e.target.value })}
                    placeholder="Enter current Admin ID (e.g. Bisu)"
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1 font-cinzel">New Admin ID *</label>
                  <input
                    type="text"
                    required
                    value={accountForm.newAdminId}
                    onChange={(e) => setAccountForm({ ...accountForm, newAdminId: e.target.value })}
                    placeholder="Enter new Admin ID"
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                  />
                </div>

                <div className="pt-2 border-t border-zinc-900">
                  <label className="text-zinc-300 block mb-1 font-cinzel">Current Password *</label>
                  <input
                    type="password"
                    required
                    value={accountForm.currentPassword}
                    onChange={(e) => setAccountForm({ ...accountForm, currentPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1 font-cinzel">New Password *</label>
                  <input
                    type="password"
                    required
                    value={accountForm.newPassword}
                    onChange={(e) => setAccountForm({ ...accountForm, newPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1 font-cinzel">Confirm New Password *</label>
                  <input
                    type="password"
                    required
                    value={accountForm.confirmNewPassword}
                    onChange={(e) => setAccountForm({ ...accountForm, confirmNewPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                  />
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full glow-red-button py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                  >
                    UPDATE ACCOUNT CREDENTIALS
                  </button>
                </div>
              </form>
            </div>
          )}

        </main>

      </div>
    </div>
  );
};
