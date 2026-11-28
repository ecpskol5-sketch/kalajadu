import React, { useState } from 'react';
import {
  ServiceItem,
  TestimonialItem,
  ConsultationRequest,
  ContactMessage,
  SiteSettings,
} from '../../types';
import { storageService } from '../../services/storageService';
import { TridentLogo, WhatsAppIcon } from '../Icons';
import {
  X,
  LayoutDashboard,
  Sparkles,
  MessageSquare,
  Users,
  Settings,
  ShieldCheck,
  Plus,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  CheckCircle,
  Clock,
  Search,
  RotateCcw,
  LogOut,
  Phone,
  Mail,
  Calendar,
} from 'lucide-react';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  settings: SiteSettings;
  onRefreshData: () => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  services,
  testimonials,
  settings,
  onRefreshData,
}) => {
  if (!isOpen) return null;

  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    storageService.isAdminLoggedIn()
  );
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Active Tab
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'consultations' | 'messages' | 'services' | 'testimonials' | 'settings'
  >('dashboard');

  // Search queries
  const [searchQuery, setSearchQuery] = useState('');

  // State copies
  const [consultations, setConsultations] = useState<ConsultationRequest[]>(
    storageService.getConsultations()
  );
  const [messages, setMessages] = useState<ContactMessage[]>(
    storageService.getMessages()
  );

  // Settings form
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(settings);

  // Service Edit / Add Modal state
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isAddingService, setIsAddingService] = useState(false);

  // Testimonial Edit / Add Modal state
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);
  const [isAddingTestimonial, setIsAddingTestimonial] = useState(false);

  // Selected Consultation Detail view
  const [selectedConsultation, setSelectedConsultation] = useState<ConsultationRequest | null>(null);

  // Login handler (Default password "kalaajadu2026" or "admin123")
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'kalaajadu2026' || passwordInput === 'admin123' || passwordInput === 'admin') {
      storageService.setAdminLoggedIn(true);
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিন (Default: kalaajadu2026)');
    }
  };

  const handleLogout = () => {
    storageService.setAdminLoggedIn(false);
    setIsAuthenticated(false);
    setPasswordInput('');
  };

  // Status updates
  const handleUpdateConsultationStatus = (
    id: string,
    status: ConsultationRequest['status']
  ) => {
    const updated = storageService.updateConsultationStatus(id, status);
    setConsultations(updated);
    if (selectedConsultation?.id === id) {
      setSelectedConsultation({ ...selectedConsultation, status });
    }
  };

  const handleDeleteConsultation = (id: string) => {
    if (window.confirm('Are you sure you want to delete this consultation request?')) {
      const updated = storageService.deleteConsultation(id);
      setConsultations(updated);
      if (selectedConsultation?.id === id) setSelectedConsultation(null);
    }
  };

  const handleUpdateMessageStatus = (id: string, status: ContactMessage['status']) => {
    const updated = storageService.updateMessageStatus(id, status);
    setMessages(updated);
  };

  const handleDeleteMessage = (id: string) => {
    if (window.confirm('Delete this message?')) {
      const updated = storageService.deleteMessage(id);
      setMessages(updated);
    }
  };

  // Service management handlers
  const handleToggleServicePublish = (id: string) => {
    const all = storageService.getServices();
    const updated = all.map((s) => (s.id === id ? { ...s, published: !s.published } : s));
    storageService.saveServices(updated);
    onRefreshData();
  };

  const handleDeleteService = (id: string) => {
    if (window.confirm('Delete this service permanently?')) {
      const all = storageService.getServices();
      const updated = all.filter((s) => s.id !== id);
      storageService.saveServices(updated);
      onRefreshData();
    }
  };

  const handleSaveService = (service: ServiceItem) => {
    const all = storageService.getServices();
    let updated: ServiceItem[];
    if (isAddingService) {
      updated = [...all, service];
    } else {
      updated = all.map((s) => (s.id === service.id ? service : s));
    }
    storageService.saveServices(updated);
    setIsAddingService(false);
    setEditingService(null);
    onRefreshData();
  };

  // Testimonial handlers
  const handleToggleTestimonialPublish = (id: string) => {
    const all = storageService.getTestimonials();
    const updated = all.map((t) => (t.id === id ? { ...t, published: !t.published } : t));
    storageService.saveTestimonials(updated);
    onRefreshData();
  };

  const handleDeleteTestimonial = (id: string) => {
    if (window.confirm('Delete this testimonial?')) {
      const all = storageService.getTestimonials();
      const updated = all.filter((t) => t.id !== id);
      storageService.saveTestimonials(updated);
      onRefreshData();
    }
  };

  const handleSaveTestimonial = (testimonial: TestimonialItem) => {
    const all = storageService.getTestimonials();
    let updated: TestimonialItem[];
    if (isAddingTestimonial) {
      updated = [...all, testimonial];
    } else {
      updated = all.map((t) => (t.id === testimonial.id ? testimonial : t));
    }
    storageService.saveTestimonials(updated);
    setIsAddingTestimonial(false);
    setEditingTestimonial(null);
    onRefreshData();
  };

  // Save Settings
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    storageService.saveSettings(settingsForm);
    onRefreshData();
    alert('Settings successfully updated!');
  };

  // Reset all
  const handleResetData = () => {
    if (window.confirm('Reset all services, testimonials, and settings to original defaults?')) {
      storageService.resetAllData();
      onRefreshData();
      setConsultations(storageService.getConsultations());
      setMessages(storageService.getMessages());
      setSettingsForm(storageService.getSettings());
      alert('Reset complete.');
    }
  };

  // Stats calculation
  const newConsultationsCount = consultations.filter((c) => c.status === 'new').length;
  const unreadMessagesCount = messages.filter((m) => m.status === 'unread').length;
  const publishedServicesCount = services.filter((s) => s.published).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 animate-in fade-in">
      <div className="relative w-full max-w-6xl h-[92vh] bg-[#0c090e] border border-red-900/60 rounded-2xl shadow-[0_0_60px_rgba(220,38,38,0.4)] flex flex-col overflow-hidden text-zinc-200">
        
        {/* Top Header */}
        <div className="px-6 py-4 bg-[#14080e] border-b border-red-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <TridentLogo className="w-7 h-8 text-red-600" />
            <div>
              <span className="font-cinzel font-bold text-lg text-white uppercase tracking-wider block">
                KALAA JADU — Admin Sanctum
              </span>
              <span className="text-[10px] text-zinc-400 font-mono">
                Encrypted Control Center
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-red-950/80 hover:bg-red-900 text-xs text-red-300 font-medium"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-black/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* If not logged in, show Login Screen */}
        {!isAuthenticated ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="max-w-md w-full p-8 rounded-2xl bg-[#140b15] border border-red-950/80 shadow-2xl text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-red-950/50 border border-red-800 flex items-center justify-center mx-auto text-red-500 shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  Admin Verification
                </h3>
                <p className="text-xs text-zinc-400 mt-1 font-bengali">
                  এডমিন প্যানেলে প্রবেশের জন্য পাসওয়ার্ড দিন
                </p>
              </div>

              {authError && (
                <div className="p-3 rounded bg-red-950/60 border border-red-800/80 text-xs text-red-300">
                  {authError}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="password"
                  placeholder="Enter Password (e.g. kalaajadu2026)"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-black border border-red-950 text-zinc-200 text-sm focus:outline-none focus:border-red-600 font-mono"
                  autoFocus
                />
                <button
                  type="submit"
                  className="w-full glow-red-button py-3 rounded-lg text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Authenticate & Unlock
                </button>
              </form>

              <div className="text-[11px] text-zinc-500 font-mono">
                Hint: Default access key is <span className="text-red-400">kalaajadu2026</span>
              </div>
            </div>
          </div>
        ) : (
          /* Main Admin Workspace with Sidebar Navigation */
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar Tabs */}
            <div className="w-56 bg-[#09060b] border-r border-red-950/70 p-4 flex flex-col justify-between shrink-0">
              <div className="space-y-1.5">
                {[
                  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
                  {
                    id: 'consultations',
                    label: 'Requests',
                    icon: MessageSquare,
                    badge: newConsultationsCount > 0 ? newConsultationsCount : null,
                  },
                  {
                    id: 'messages',
                    label: 'Messages',
                    icon: Mail,
                    badge: unreadMessagesCount > 0 ? unreadMessagesCount : null,
                  },
                  { id: 'services', label: 'Services', icon: Sparkles, badge: services.length },
                  { id: 'testimonials', label: 'Testimonials', icon: Users, badge: testimonials.length },
                  { id: 'settings', label: 'Settings & SEO', icon: Settings, badge: null },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium font-cinzel transition-all ${
                        isActive
                          ? 'bg-red-950/80 text-white border border-red-700/60 shadow-[0_0_12px_rgba(220,38,38,0.3)]'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-red-500" />
                        <span>{tab.label}</span>
                      </div>
                      {tab.badge !== null && (
                        <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-red-600 text-white font-mono">
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Reset Database Button */}
              <div className="pt-4 border-t border-zinc-900">
                <button
                  onClick={handleResetData}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded text-[11px] text-zinc-500 hover:text-red-400 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Demo Data</span>
                </button>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto p-6 bg-[#0a070c]">
              
              {/* TAB 1: DASHBOARD */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-cinzel text-xl font-bold text-white tracking-wider">
                      Executive Overview
                    </h3>
                    <p className="text-xs text-zinc-400 font-bengali">
                      ওয়েবসাইট পারফরম্যান্স, ক্লায়েন্ট রিকুয়েস্ট এবং সাম্প্রতিক কার্যকলাপ
                    </p>
                  </div>

                  {/* 4 Stat Cards */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-[#120a14] border border-red-950/80 space-y-1">
                      <span className="text-[11px] text-zinc-400 font-cinzel uppercase">
                        Pending Requests
                      </span>
                      <div className="text-2xl font-bold font-mono text-red-500">
                        {newConsultationsCount}
                      </div>
                      <div className="text-[10px] text-zinc-500">Total: {consultations.length}</div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#120a14] border border-red-950/80 space-y-1">
                      <span className="text-[11px] text-zinc-400 font-cinzel uppercase">
                        Unread Messages
                      </span>
                      <div className="text-2xl font-bold font-mono text-amber-500">
                        {unreadMessagesCount}
                      </div>
                      <div className="text-[10px] text-zinc-500">Total: {messages.length}</div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#120a14] border border-red-950/80 space-y-1">
                      <span className="text-[11px] text-zinc-400 font-cinzel uppercase">
                        Active Services
                      </span>
                      <div className="text-2xl font-bold font-mono text-emerald-400">
                        {publishedServicesCount}
                      </div>
                      <div className="text-[10px] text-zinc-500">Published out of {services.length}</div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#120a14] border border-red-950/80 space-y-1">
                      <span className="text-[11px] text-zinc-400 font-cinzel uppercase">
                        Reviews
                      </span>
                      <div className="text-2xl font-bold font-mono text-purple-400">
                        {testimonials.length}
                      </div>
                      <div className="text-[10px] text-zinc-500">5-Star verified reviews</div>
                    </div>
                  </div>

                  {/* Recent Consultations Table Preview */}
                  <div className="p-5 rounded-2xl bg-[#0f0912] border border-red-950/80 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-cinzel text-sm font-bold text-white uppercase tracking-wider">
                        Recent Inbound Consultation Requests
                      </h4>
                      <button
                        onClick={() => setActiveTab('consultations')}
                        className="text-xs text-red-400 hover:underline"
                      >
                        View All →
                      </button>
                    </div>

                    <div className="space-y-2">
                      {consultations.slice(0, 4).map((c) => (
                        <div
                          key={c.id}
                          onClick={() => {
                            setSelectedConsultation(c);
                            setActiveTab('consultations');
                          }}
                          className="flex items-center justify-between p-3 rounded-lg bg-[#150c18] border border-zinc-900 hover:border-red-900/60 cursor-pointer transition-colors"
                        >
                          <div>
                            <div className="font-bengali font-bold text-sm text-zinc-200">
                              {c.fullName}
                            </div>
                            <div className="text-xs text-zinc-400 font-mono">
                              {c.phone} • <span className="text-red-400">{c.serviceName}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono ${
                                c.status === 'new'
                                  ? 'bg-red-950 text-red-400 border border-red-800'
                                  : 'bg-zinc-800 text-zinc-400'
                              }`}
                            >
                              {c.status}
                            </span>
                            <span className="text-[11px] text-zinc-500">
                              {new Date(c.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: CONSULTATION REQUESTS */}
              {activeTab === 'consultations' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="font-cinzel text-lg font-bold text-white tracking-wider">
                        Consultation Requests
                      </h3>
                      <p className="text-xs text-zinc-400 font-bengali">
                        গ্রাহকদের প্রেরিত আধ্যাত্মিক সমস্যা ও যোগাযোগের অনুরোধ
                      </p>
                    </div>

                    {/* Search */}
                    <div className="relative">
                      <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        placeholder="Search name, phone, service..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 pr-4 py-1.5 rounded-lg bg-black border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>

                  {/* Requests Table */}
                  <div className="rounded-xl border border-red-950 overflow-hidden bg-[#0d0811]">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#150a17] text-zinc-400 uppercase font-cinzel text-[10px] tracking-wider border-b border-red-950">
                          <tr>
                            <th className="p-3">Ref ID</th>
                            <th className="p-3">Customer</th>
                            <th className="p-3">Service</th>
                            <th className="p-3">Contact Time</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Date</th>
                            <th className="p-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900 text-zinc-300">
                          {consultations
                            .filter(
                              (c) =>
                                c.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                c.phone.includes(searchQuery) ||
                                c.serviceName.toLowerCase().includes(searchQuery.toLowerCase())
                            )
                            .map((c) => (
                              <tr
                                key={c.id}
                                className="hover:bg-red-950/20 transition-colors"
                              >
                                <td className="p-3 font-mono text-zinc-500">{c.id}</td>
                                <td className="p-3 font-bold text-zinc-100">
                                  {c.fullName}
                                  <div className="font-normal font-mono text-[11px] text-zinc-400">
                                    {c.phone}
                                  </div>
                                </td>
                                <td className="p-3 text-red-300 font-bengali">{c.serviceName}</td>
                                <td className="p-3 text-zinc-400">{c.preferredTime}</td>
                                <td className="p-3">
                                  <select
                                    value={c.status}
                                    onChange={(e) =>
                                      handleUpdateConsultationStatus(
                                        c.id,
                                        e.target.value as ConsultationRequest['status']
                                      )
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
                                <td className="p-3 text-zinc-500">
                                  {new Date(c.createdAt).toLocaleDateString()}
                                </td>
                                <td className="p-3 text-right space-x-2">
                                  <button
                                    onClick={() => setSelectedConsultation(c)}
                                    className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px]"
                                  >
                                    View
                                  </button>
                                  <button
                                    onClick={() => handleDeleteConsultation(c.id)}
                                    className="p-1 rounded text-red-500 hover:bg-red-950"
                                    title="Delete"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Consultation Detail Modal / Drawer */}
                  {selectedConsultation && (
                    <div className="p-5 rounded-2xl bg-[#140b17] border border-red-900/60 space-y-4">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                        <h4 className="font-cinzel text-base font-bold text-white uppercase">
                          Consultation Detail — {selectedConsultation.fullName} ({selectedConsultation.id})
                        </h4>
                        <button
                          onClick={() => setSelectedConsultation(null)}
                          className="text-zinc-400 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-bengali">
                        <div className="p-3 rounded-lg bg-black/50 border border-zinc-900">
                          <span className="text-zinc-500 block font-sans">Phone / WhatsApp:</span>
                          <span className="font-mono text-zinc-200">{selectedConsultation.phone}</span>
                          <div className="mt-2">
                            <a
                              href={`https://wa.me/${selectedConsultation.phone.replace(/[^0-9]/g, '')}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-emerald-400 hover:underline font-sans"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5" /> Open WhatsApp
                            </a>
                          </div>
                        </div>

                        <div className="p-3 rounded-lg bg-black/50 border border-zinc-900">
                          <span className="text-zinc-500 block font-sans">Service Requested:</span>
                          <span className="text-red-400 font-semibold">{selectedConsultation.serviceName}</span>
                          <span className="text-zinc-400 block mt-1">
                            Time: {selectedConsultation.preferredTime}
                          </span>
                        </div>

                        <div className="p-3 rounded-lg bg-black/50 border border-zinc-900">
                          <span className="text-zinc-500 block font-sans">Current Status:</span>
                          <span className="font-mono uppercase font-bold text-zinc-200">
                            {selectedConsultation.status}
                          </span>
                        </div>
                      </div>

                      <div>
                        <span className="text-xs text-zinc-400 block mb-1 font-bengali">
                          Problem Description:
                        </span>
                        <div className="p-4 rounded-xl bg-black/70 border border-zinc-900 text-xs sm:text-sm text-zinc-200 leading-relaxed font-bengali">
                          {selectedConsultation.message}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: CONTACT MESSAGES */}
              {activeTab === 'messages' && (
                <div className="space-y-4">
                  <h3 className="font-cinzel text-lg font-bold text-white tracking-wider">
                    Contact Form Submissions
                  </h3>
                  <div className="space-y-3">
                    {messages.map((m) => (
                      <div
                        key={m.id}
                        className={`p-4 rounded-xl border transition-all ${
                          m.status === 'unread'
                            ? 'bg-[#150a16] border-red-800/80 shadow-[0_0_15px_rgba(220,38,38,0.2)]'
                            : 'bg-[#0f0a12] border-zinc-900'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-zinc-100 font-bengali text-sm">
                              {m.name}
                            </span>
                            <span className="text-xs text-zinc-400 font-mono">{m.phone}</span>
                            {m.email && (
                              <span className="text-xs text-zinc-500 font-mono">{m.email}</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                handleUpdateMessageStatus(
                                  m.id,
                                  m.status === 'unread' ? 'read' : 'unread'
                                )
                              }
                              className="px-2 py-0.5 rounded text-[10px] bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                            >
                              {m.status === 'unread' ? 'Mark Read' : 'Mark Unread'}
                            </button>
                            <button
                              onClick={() => handleDeleteMessage(m.id)}
                              className="p-1 text-red-500 hover:text-red-400"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {m.subject && (
                          <div className="text-xs font-semibold text-red-400 font-bengali mb-1">
                            {m.subject}
                          </div>
                        )}
                        <p className="text-xs text-zinc-300 font-bengali leading-relaxed">
                          {m.message}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: SERVICES MANAGEMENT */}
              {activeTab === 'services' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-cinzel text-lg font-bold text-white tracking-wider">
                        Service Catalog Management
                      </h3>
                      <p className="text-xs text-zinc-400 font-bengali">
                        ৮টি প্রধান তান্ত্রিক সেবা পরিচালনা, নতুন সেবা সংযোজন ও বিবরণ সম্পাদন
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setEditingService({
                          id: `svc-${Date.now()}`,
                          slug: 'new-service',
                          titleBn: 'নতুন সেবা',
                          titleEn: 'New Service',
                          subtitleBn: 'সেবা বিবরণ',
                          subtitleEn: 'Service subtitle',
                          shortDescBn: 'সংক্ষিপ্ত বিবরণ',
                          shortDescEn: 'Short description',
                          fullDescBn: 'বিস্তারিত আধ্যাত্মিক বিবরণ',
                          fullDescEn: 'Full spiritual description',
                          category: 'love',
                          image: '/assets/images/services_grid_banner_1790577109537.jpg',
                          published: true,
                          order: services.length + 1,
                          benefitsBn: ['সমস্যার সমাধান ১', 'শান্তি ও সমৃদ্ধি ২'],
                          benefitsEn: ['Benefit 1', 'Benefit 2'],
                          processBn: ['১. রাশি কুণ্ডলী বিচার', '২. যজ্ঞ সংকল্প'],
                          processEn: ['1. Horoscope audit', '2. Yajna ritual'],
                          faqs: [],
                        });
                        setIsAddingService(true);
                      }}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-800 hover:bg-red-700 text-white text-xs font-semibold"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Service</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services.map((svc) => (
                      <div
                        key={svc.id}
                        className="p-4 rounded-xl bg-[#110a14] border border-red-950 flex gap-4 items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={svc.image}
                            alt=""
                            className="w-14 h-14 rounded-lg object-cover bg-black shrink-0 border border-zinc-800"
                          />
                          <div>
                            <div className="font-bengali font-bold text-sm text-zinc-100">
                              {svc.titleBn}
                            </div>
                            <div className="text-xs text-zinc-400 font-cinzel">{svc.titleEn}</div>
                            <div className="text-[10px] text-red-400 font-mono mt-0.5">
                              Category: {svc.category} • Order: #{svc.order}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleServicePublish(svc.id)}
                            className="p-1.5 rounded bg-black/60 text-zinc-400 hover:text-white"
                            title={svc.published ? 'Published' : 'Hidden'}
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
                            title="Edit Service"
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
                    ))}
                  </div>

                  {/* Service Edit Modal */}
                  {editingService && (
                    <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
                      <div className="bg-[#120a15] border border-red-800 rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[85vh] overflow-y-auto">
                        <h4 className="font-cinzel text-lg font-bold text-white">
                          {isAddingService ? 'Add New Service' : 'Edit Service'}
                        </h4>

                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div>
                            <label className="text-zinc-400 block mb-1">Bengali Title</label>
                            <input
                              type="text"
                              value={editingService.titleBn}
                              onChange={(e) =>
                                setEditingService({ ...editingService, titleBn: e.target.value })
                              }
                              className="w-full p-2 bg-black border border-zinc-800 rounded text-zinc-100"
                            />
                          </div>
                          <div>
                            <label className="text-zinc-400 block mb-1">English Title</label>
                            <input
                              type="text"
                              value={editingService.titleEn}
                              onChange={(e) =>
                                setEditingService({ ...editingService, titleEn: e.target.value })
                              }
                              className="w-full p-2 bg-black border border-zinc-800 rounded text-zinc-100"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-xs text-zinc-400 block mb-1">Subtitle (Bengali)</label>
                          <input
                            type="text"
                            value={editingService.subtitleBn}
                            onChange={(e) =>
                              setEditingService({ ...editingService, subtitleBn: e.target.value })
                            }
                            className="w-full p-2 bg-black border border-zinc-800 rounded text-xs text-zinc-100"
                          />
                        </div>

                        <div>
                          <label className="text-xs text-zinc-400 block mb-1">
                            Full Description (Bengali)
                          </label>
                          <textarea
                            rows={3}
                            value={editingService.fullDescBn}
                            onChange={(e) =>
                              setEditingService({ ...editingService, fullDescBn: e.target.value })
                            }
                            className="w-full p-2 bg-black border border-zinc-800 rounded text-xs text-zinc-100"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div>
                            <label className="text-zinc-400 block mb-1">Category</label>
                            <select
                              value={editingService.category}
                              onChange={(e) =>
                                setEditingService({
                                  ...editingService,
                                  category: e.target.value as any,
                                })
                              }
                              className="w-full p-2 bg-black border border-zinc-800 rounded text-zinc-100"
                            >
                              <option value="love">love</option>
                              <option value="vashikaran">vashikaran</option>
                              <option value="business">business</option>
                              <option value="protection">protection</option>
                              <option value="career">career</option>
                              <option value="life">life</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-zinc-400 block mb-1">Display Order</label>
                            <input
                              type="number"
                              value={editingService.order}
                              onChange={(e) =>
                                setEditingService({
                                  ...editingService,
                                  order: parseInt(e.target.value) || 1,
                                })
                              }
                              className="w-full p-2 bg-black border border-zinc-800 rounded text-zinc-100"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-3">
                          <button
                            type="button"
                            onClick={() => setEditingService(null)}
                            className="px-4 py-2 rounded bg-zinc-800 text-xs text-zinc-300"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSaveService(editingService)}
                            className="px-5 py-2 rounded bg-red-700 hover:bg-red-600 text-xs font-bold text-white"
                          >
                            Save Service
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: TESTIMONIALS */}
              {activeTab === 'testimonials' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-cinzel text-lg font-bold text-white tracking-wider">
                        Client Testimonials
                      </h3>
                      <p className="text-xs text-zinc-400 font-bengali">
                        গ্রাহকদের প্রশংসাপত্র ও রেটিং পরিচালনা
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setEditingTestimonial({
                          id: `test-${Date.now()}`,
                          nameBn: 'নতুন গ্রাহক',
                          nameEn: 'New Client',
                          locationBn: 'কলকাতা',
                          locationEn: 'Kolkata',
                          reviewBn: '“গুরুজির আশীর্বাদে আমার সমস্যার সমাধান হয়েছে।”',
                          reviewEn: '"My problem resolved with Guruji’s divine blessings."',
                          serviceBn: 'তন্ত্র পরামর্শ',
                          serviceEn: 'Tantra Consultation',
                          rating: 5,
                          date: 'Today',
                          published: true,
                        });
                        setIsAddingTestimonial(true);
                      }}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-800 hover:bg-red-700 text-white text-xs font-semibold"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Testimonial</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {testimonials.map((t) => (
                      <div
                        key={t.id}
                        className="p-4 rounded-xl bg-[#110a14] border border-red-950 flex items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bengali font-bold text-sm text-zinc-100">
                              {t.nameBn}
                            </span>
                            <span className="text-xs text-zinc-400 font-sans">({t.nameEn})</span>
                            <span className="text-xs text-red-500 font-mono">
                              ★ {t.rating} Stars
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 font-bengali mt-1 italic">
                            {t.reviewBn}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => handleToggleTestimonialPublish(t.id)}
                            className="p-1.5 rounded bg-black/60 text-zinc-400 hover:text-white"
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

                  {/* Testimonial Add/Edit Modal */}
                  {editingTestimonial && (
                    <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
                      <div className="bg-[#120a15] border border-red-800 rounded-2xl max-w-lg w-full p-6 space-y-4">
                        <h4 className="font-cinzel text-lg font-bold text-white">
                          {isAddingTestimonial ? 'Add Testimonial' : 'Edit Testimonial'}
                        </h4>

                        <div className="space-y-3 text-xs">
                          <div>
                            <label className="text-zinc-400 block mb-1">Customer Name (Bengali)</label>
                            <input
                              type="text"
                              value={editingTestimonial.nameBn}
                              onChange={(e) =>
                                setEditingTestimonial({ ...editingTestimonial, nameBn: e.target.value })
                              }
                              className="w-full p-2 bg-black border border-zinc-800 rounded text-zinc-100"
                            />
                          </div>

                          <div>
                            <label className="text-zinc-400 block mb-1">Customer Review (Bengali)</label>
                            <textarea
                              rows={3}
                              value={editingTestimonial.reviewBn}
                              onChange={(e) =>
                                setEditingTestimonial({ ...editingTestimonial, reviewBn: e.target.value })
                              }
                              className="w-full p-2 bg-black border border-zinc-800 rounded text-zinc-100"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-zinc-400 block mb-1">Service Tag</label>
                              <input
                                type="text"
                                value={editingTestimonial.serviceBn}
                                onChange={(e) =>
                                  setEditingTestimonial({
                                    ...editingTestimonial,
                                    serviceBn: e.target.value,
                                  })
                                }
                                className="w-full p-2 bg-black border border-zinc-800 rounded text-zinc-100"
                              />
                            </div>
                            <div>
                              <label className="text-zinc-400 block mb-1">Location</label>
                              <input
                                type="text"
                                value={editingTestimonial.locationBn}
                                onChange={(e) =>
                                  setEditingTestimonial({
                                    ...editingTestimonial,
                                    locationBn: e.target.value,
                                  })
                                }
                                className="w-full p-2 bg-black border border-zinc-800 rounded text-zinc-100"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-3">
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
                            className="px-5 py-2 rounded bg-red-700 hover:bg-red-600 text-xs font-bold text-white"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 6: SETTINGS & SEO */}
              {activeTab === 'settings' && (
                <form onSubmit={handleSaveSettings} className="space-y-6">
                  <div>
                    <h3 className="font-cinzel text-lg font-bold text-white tracking-wider">
                      Website & Communication Settings
                    </h3>
                    <p className="text-xs text-zinc-400 font-bengali">
                      হোয়াটসঅ্যাপ নম্বর, ফোন, ঠিকানা ও হোমপেজের টেক্সট নিয়ন্ত্রণ
                    </p>
                  </div>

                  {/* Section A: Contact & WhatsApp */}
                  <div className="p-5 rounded-2xl bg-[#120a14] border border-red-950/80 space-y-4">
                    <h4 className="font-cinzel text-xs font-bold text-red-400 uppercase tracking-widest">
                      WhatsApp & Contact Configuration
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="text-zinc-300 block mb-1">WhatsApp Number *</label>
                        <input
                          type="text"
                          value={settingsForm.whatsappNumber}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                        />
                      </div>

                      <div>
                        <label className="text-zinc-300 block mb-1">Phone Helpline</label>
                        <input
                          type="text"
                          value={settingsForm.phone}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, phone: e.target.value })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                        />
                      </div>
                    </div>

                    <div className="text-xs">
                      <label className="text-zinc-300 block mb-1">WhatsApp Default Pre-filled Message</label>
                      <input
                        type="text"
                        value={settingsForm.whatsappDefaultMsg}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, whatsappDefaultMsg: e.target.value })
                        }
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="text-zinc-300 block mb-1">Email</label>
                        <input
                          type="email"
                          value={settingsForm.email}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, email: e.target.value })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-mono"
                        />
                      </div>

                      <div>
                        <label className="text-zinc-300 block mb-1">Enable Floating WhatsApp Button</label>
                        <select
                          value={settingsForm.enableFloatingWhatsApp ? 'yes' : 'no'}
                          onChange={(e) =>
                            setSettingsForm({
                              ...settingsForm,
                              enableFloatingWhatsApp: e.target.value === 'yes',
                            })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100"
                        >
                          <option value="yes">Enabled (Yes)</option>
                          <option value="no">Disabled (No)</option>
                        </select>
                      </div>
                    </div>

                    <div className="text-xs">
                      <label className="text-zinc-300 block mb-1">Sanctum Address (Bengali)</label>
                      <input
                        type="text"
                        value={settingsForm.addressBn}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, addressBn: e.target.value })
                        }
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali"
                      />
                    </div>
                  </div>

                  {/* Section B: Homepage Headlines */}
                  <div className="p-5 rounded-2xl bg-[#120a14] border border-red-950/80 space-y-4">
                    <h4 className="font-cinzel text-xs font-bold text-red-400 uppercase tracking-widest">
                      Hero Section Headings
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="text-zinc-300 block mb-1">Main Headline (White - Bengali)</label>
                        <input
                          type="text"
                          value={settingsForm.heroTitleMainBn}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, heroTitleMainBn: e.target.value })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali"
                        />
                      </div>

                      <div>
                        <label className="text-zinc-300 block mb-1">Dripping Red Headline (Bengali)</label>
                        <input
                          type="text"
                          value={settingsForm.heroTitleRedBn}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, heroTitleRedBn: e.target.value })
                          }
                          className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali font-bold text-red-500"
                        />
                      </div>
                    </div>

                    <div className="text-xs">
                      <label className="text-zinc-300 block mb-1">Hero Subtext Description</label>
                      <input
                        type="text"
                        value={settingsForm.heroSubtextBn}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, heroSubtextBn: e.target.value })
                        }
                        className="w-full p-2.5 bg-black border border-zinc-800 rounded text-zinc-100 font-bengali"
                      />
                    </div>
                  </div>

                  {/* Submit Changes */}
                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="glow-red-button px-8 py-3 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-widest cursor-pointer"
                    >
                      Save Configuration
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
