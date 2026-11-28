export interface ServiceCustomOptionItem {
  id: string;
  labelBn: string;
  labelEn: string;
  badgeBn?: string;
  badgeEn?: string;
}

export interface ServiceCustomOptionGroup {
  id: string;
  titleBn: string;
  titleEn: string;
  type: 'radio' | 'checkbox' | 'select';
  required?: boolean;
  options: ServiceCustomOptionItem[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  shortDescBn: string;
  shortDescEn: string;
  fullDescBn: string;
  fullDescEn: string;
  category: 'love' | 'vashikaran' | 'business' | 'protection' | 'career' | 'life';
  image: string;
  published: boolean;
  order: number;
  benefitsBn: string[];
  benefitsEn: string[];
  processBn: string[];
  processEn: string[];
  faqs: {
    questionBn: string;
    questionEn: string;
    answerBn: string;
    answerEn: string;
  }[];
  customOptionGroups?: ServiceCustomOptionGroup[];
}

export interface TestimonialItem {
  id: string;
  nameBn: string;
  nameEn: string;
  locationBn: string;
  locationEn: string;
  reviewBn: string;
  reviewEn: string;
  serviceBn: string;
  serviceEn: string;
  rating: number;
  date: string;
  avatar?: string;
  published: boolean;
}

export interface ConsultationRequest {
  id: string;
  orderId?: string; // Formatted unique Order ID e.g. ORD-2026-1001
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  serviceId: string;
  serviceName: string;
  problemCategory: string;
  preferredTime: string;
  message: string;
  // Dynamic Service Customization Choices (Module 1 & 3)
  selectedOptions?: Record<string, string | string[]>;
  selectedOptionsSummary?: string;
  // Guru Dakshina Payment details (Module 2)
  transactionId?: string;
  paymentMethod?: string;
  paymentAmount?: number;
  paymentCurrency?: string;
  paymentStatus: 'unpaid' | 'pending_verification' | 'verified' | 'rejected';
  // Order Tracking Status (Module 4 & 5)
  status: 'new' | 'contacted' | 'in_progress' | 'completed' | 'cancelled';
  trackingStatus?: 'pending' | 'processing' | 'completed' | 'cancelled';
  trackingStep?: number; // 1: Order Placed, 2: Dakshina Verified, 3: Sankalpa Done, 4: Tantra Yajna in Progress, 5: Completed
  trackingNotes?: string;
  createdAt: string;
  updatedAt?: string;
  notes?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied' | 'closed';
  createdAt: string;
}

export interface SiteSettings {
  websiteName: string;
  taglineBn: string;
  taglineEn: string;
  phone: string;
  whatsappNumber: string;
  whatsappDefaultMsg: string;
  email: string;
  addressBn: string;
  addressEn: string;
  workingHoursBn: string;
  workingHoursEn: string;
  heroBadgeBn: string;
  heroBadgeEn: string;
  heroTitleMainBn: string;
  heroTitleMainEn: string;
  heroTitleRedBn: string;
  heroTitleRedEn: string;
  heroSubtextBn: string;
  heroSubtextEn: string;
  videoUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  mapEmbedUrl: string;
  enableFloatingWhatsApp: boolean;
  // Media & Section Customization
  heroBannerUrl?: string;
  logoUrl?: string;
  gurujiPhotoUrl?: string;
  gurujiTitleBn?: string;
  gurujiTitleEn?: string;
  gurujiNameBn?: string;
  gurujiNameEn?: string;
  gurujiQuoteBn?: string;
  gurujiQuoteEn?: string;
  gurujiBioBn?: string;
  gurujiBioEn?: string;
  gurujiExperienceBn?: string;
  gurujiExperienceEn?: string;
  proofBannerUrl?: string;
  proofTitleBn?: string;
  proofTitleEn?: string;
  proofDescBn?: string;
  proofDescEn?: string;
  footerTagline?: string;
  copyrightText?: string;
  disclaimerText?: string;
  // Guru Dakshina QR Payment settings
  guruDakshinaAmount: number;
  guruDakshinaCurrency: string;
  guruDakshinaQrUrl: string;
  paymentInstructionsBn: string;
  paymentInstructionsEn: string;
  paymentAccountDetails: string;
  trustBoxes: {
    id: string;
    titleBn: string;
    titleEn: string;
    subtitleBn: string;
    subtitleEn: string;
    icon: 'shield' | 'temple' | 'trident' | 'support' | 'guarantee';
  }[];
}
