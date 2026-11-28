import { jsPDF } from 'jspdf';
import { ConsultationRequest, SiteSettings } from '../types';

/**
 * Generates a high-res vector Trishul Logo on an offscreen canvas.
 * Guarantees instantaneous, zero-delay rendering without external image dependencies.
 */
const createLogoDataUrl = (): string => {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 180;
    canvas.height = 216;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    ctx.clearRect(0, 0, 180, 216);

    const s = 1.8;
    ctx.save();
    ctx.scale(s, s);

    // Deep crimson / red gradient
    const gradRed = ctx.createLinearGradient(0, 0, 100, 120);
    gradRed.addColorStop(0, '#ff4444');
    gradRed.addColorStop(0.35, '#dc2626');
    gradRed.addColorStop(0.75, '#991b1b');
    gradRed.addColorStop(1, '#4a0404');

    // Golden gradient
    const gradGold = ctx.createLinearGradient(0, 0, 100, 0);
    gradGold.addColorStop(0, '#fde047');
    gradGold.addColorStop(0.45, '#f59e0b');
    gradGold.addColorStop(1, '#b45309');

    // Central blade
    ctx.fillStyle = gradRed;
    ctx.beginPath();
    ctx.moveTo(50, 4);
    ctx.lineTo(58, 36);
    ctx.lineTo(54, 50);
    ctx.lineTo(46, 50);
    ctx.lineTo(42, 36);
    ctx.closePath();
    ctx.fill();

    // Central blade gold accent
    ctx.fillStyle = gradGold;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.moveTo(50, 10);
    ctx.lineTo(54, 34);
    ctx.lineTo(50, 39);
    ctx.lineTo(46, 34);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1.0;

    // Left curved prong
    ctx.fillStyle = gradRed;
    ctx.beginPath();
    ctx.moveTo(43, 50);
    ctx.bezierCurveTo(35, 45, 25, 36, 18, 20);
    ctx.bezierCurveTo(20, 27, 26, 38, 33, 46);
    ctx.bezierCurveTo(23, 40, 12, 36, 4, 39);
    ctx.bezierCurveTo(13, 47, 25, 58, 41, 58);
    ctx.closePath();
    ctx.fill();

    // Right curved prong
    ctx.beginPath();
    ctx.moveTo(57, 50);
    ctx.bezierCurveTo(65, 45, 75, 36, 82, 20);
    ctx.bezierCurveTo(80, 27, 74, 38, 67, 46);
    ctx.bezierCurveTo(77, 40, 88, 36, 96, 39);
    ctx.bezierCurveTo(87, 47, 75, 58, 59, 58);
    ctx.closePath();
    ctx.fill();

    // Center sanctum ring & third eye
    ctx.beginPath();
    ctx.arc(50, 60, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = gradRed;
    ctx.fill();
    ctx.strokeStyle = gradGold;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Sacred Bindu / Third eye
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(50, 60, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Central shaft
    ctx.fillStyle = gradRed;
    ctx.fillRect(47, 68, 6, 34);

    // Gold rings on shaft
    ctx.fillStyle = gradGold;
    ctx.fillRect(45.5, 75, 9, 2.5);
    ctx.fillRect(45.5, 87, 9, 2.5);

    // Bottom pommel loop
    ctx.strokeStyle = gradGold;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(50, 107, 9, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = gradRed;
    ctx.beginPath();
    ctx.arc(50, 107, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    return canvas.toDataURL('image/png');
  } catch {
    return '';
  }
};

/**
 * Generates an official Sanctum Stamp Seal on an offscreen canvas.
 */
const createStampSealDataUrl = (): string => {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 280;
    canvas.height = 280;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    const cx = 140;
    const cy = 140;
    const color = '#991b1b'; // deep crimson sanctum ink
    ctx.clearRect(0, 0, 280, 280);

    // Outer double ring
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 126, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, 120, 0, Math.PI * 2);
    ctx.stroke();

    // Inner ring
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 84, 0, Math.PI * 2);
    ctx.stroke();

    // Circular text helper
    const drawCurvedText = (
      text: string,
      radius: number,
      startAngle: number,
      endAngle: number,
      inward: boolean
    ) => {
      const chars = text.split('');
      const step = (endAngle - startAngle) / (chars.length - 1 || 1);
      chars.forEach((ch, i) => {
        const angle = startAngle + i * step;
        ctx.save();
        ctx.translate(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
        ctx.rotate(angle + (inward ? Math.PI / 2 : -Math.PI / 2));
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      });
    };

    ctx.fillStyle = color;
    ctx.font = 'bold 11.5px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    drawCurvedText('KALAA JADU • TARAPITH & KAMAKHYA', 102, -Math.PI * 0.82, -Math.PI * 0.18, true);
    drawCurvedText('SANCTIFIED • OFFICIAL SEAL • 2026', 102, Math.PI * 0.82, Math.PI * 0.18, false);

    // Sacred Tantric Star (Hexagram)
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    const rStar = 42;
    for (let t = 0; t < 2; t++) {
      const rot = (t * Math.PI) / 3;
      ctx.beginPath();
      for (let p = 0; p < 3; p++) {
        const a = rot + (p * 2 * Math.PI) / 3 - Math.PI / 2;
        const x = cx + Math.cos(a) * rStar;
        const y = cy + Math.sin(a) * rStar;
        if (p === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }

    // Center Seal Inscriptions
    ctx.fillStyle = color;
    ctx.font = '900 13px sans-serif';
    ctx.fillText('VERIFIED', cx, cy - 8);
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText('DAKSHINA', cx, cy + 5);
    ctx.font = 'italic 8px serif';
    ctx.fillText('• TARAPITH •', cx, cy + 17);

    return canvas.toDataURL('image/png');
  } catch {
    return '';
  }
};

/**
 * Generates Guruji's authentic calligraphic signature on an offscreen canvas.
 */
const createSignatureDataUrl = (): string => {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 360;
    canvas.height = 140;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    ctx.clearRect(0, 0, 360, 140);
    const ink = '#7f1d1d'; // deep crimson spiritual ink

    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Capital T and flourish
    ctx.beginPath();
    ctx.moveTo(35, 42);
    ctx.bezierCurveTo(55, 36, 85, 38, 115, 34);
    ctx.bezierCurveTo(90, 48, 65, 68, 62, 95);
    ctx.moveTo(45, 58);
    ctx.lineTo(82, 54);
    ctx.stroke();

    // Cursive 'antrik'
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(82, 70);
    ctx.bezierCurveTo(90, 62, 98, 72, 102, 65);
    ctx.bezierCurveTo(106, 58, 110, 75, 118, 64);
    ctx.bezierCurveTo(124, 55, 130, 72, 138, 66);
    ctx.bezierCurveTo(144, 60, 148, 80, 155, 65);
    ctx.bezierCurveTo(160, 52, 168, 70, 175, 68);
    ctx.stroke();

    // Grand B and 'Bisu Nath'
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(195, 28);
    ctx.bezierCurveTo(192, 55, 190, 85, 188, 102);
    ctx.moveTo(194, 30);
    ctx.bezierCurveTo(215, 24, 235, 35, 230, 52);
    ctx.bezierCurveTo(225, 62, 210, 62, 196, 62);
    ctx.bezierCurveTo(220, 62, 242, 68, 236, 86);
    ctx.bezierCurveTo(230, 100, 205, 98, 190, 92);
    ctx.stroke();

    // Cursive flow 'isu Nath'
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(232, 85);
    ctx.bezierCurveTo(242, 75, 248, 88, 255, 80);
    ctx.bezierCurveTo(260, 72, 268, 86, 275, 78);
    ctx.bezierCurveTo(282, 70, 288, 85, 298, 74);
    ctx.moveTo(308, 60);
    ctx.bezierCurveTo(310, 85, 312, 70, 318, 84);
    ctx.bezierCurveTo(324, 76, 330, 86, 338, 75);
    ctx.stroke();

    // Dot on i
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(245, 66, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Auspicious sacred Bindu marks (3 dots)
    ctx.beginPath();
    ctx.arc(335, 52, 2, 0, Math.PI * 2);
    ctx.arc(343, 50, 2, 0, Math.PI * 2);
    ctx.arc(351, 52, 2, 0, Math.PI * 2);
    ctx.fill();

    // Sweeping Tantric underline flourish
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(40, 106);
    ctx.bezierCurveTo(120, 114, 240, 110, 335, 96);
    ctx.bezierCurveTo(350, 94, 355, 102, 338, 108);
    ctx.bezierCurveTo(290, 120, 180, 118, 95, 114);
    ctx.stroke();

    return canvas.toDataURL('image/png');
  } catch {
    return '';
  }
};

/**
 * Sanitizes strings for standard PDF Helvetica font to prevent any mojibake/garbled glyphs.
 */
const toCleanAscii = (text?: string, fallback = ''): string => {
  if (!text) return fallback;
  const clean = text.replace(/[^\x20-\x7E]/g, '').trim();
  return clean || fallback;
};

/**
 * Resolves clean English service title.
 */
const getCleanServiceName = (name?: string, serviceId?: string): string => {
  if (!name) return 'Sacred Tantric Consultation';
  // If text contains English in parentheses, e.g. "(Marriage Obstacle Removal)"
  const match = name.match(/\(([^)]+)\)/);
  if (match && /[a-zA-Z]/.test(match[1])) {
    return match[1].trim();
  }

  const sId = (serviceId || '').toLowerCase();
  const lower = name.toLowerCase();

  if (sId === 'svc-1' || lower.includes('love') || lower.includes('প্রেম')) return 'Lost Love Back Ritual (Prema Akarshana)';
  if (sId === 'svc-2' || lower.includes('vashikaran') || lower.includes('বশীকরণ')) return 'Authentic Vashikaran Maha-Prayog';
  if (sId === 'svc-3' || lower.includes('enemy') || lower.includes('শত্রু')) return 'Enemy Destruction & Protection (Shatru Vinash)';
  if (sId === 'svc-4' || lower.includes('marriage') || lower.includes('বিবাহ')) return 'Marriage Obstacle Removal (Vivah Badha Nivaran)';
  if (sId === 'svc-5' || lower.includes('business') || lower.includes('ব্যবসা')) return 'Business & Wealth Prosperity (Vyapar Vriddhi)';
  if (sId === 'svc-6' || lower.includes('career') || lower.includes('চাকরি') || lower.includes('কর্ম')) return 'Career & Job Success Ritual (Karya Siddhi)';
  if (sId === 'svc-7' || lower.includes('health') || lower.includes('রোগ') || lower.includes('স্বাস্থ্য')) return 'Health & Life Protection Shield (Arogya Raksha)';
  if (sId === 'svc-8' || lower.includes('tona') || lower.includes('টোনা') || lower.includes('কুনজর')) return 'Tona Totka & Evil Eye Dispel (Nazar Dosha)';

  const ascii = toCleanAscii(name);
  return ascii || 'Specialized Tantric Sadhana Rite';
};

/**
 * Resolves clean English category name.
 */
const getCleanCategoryName = (cat?: string): string => {
  if (!cat) return 'Spiritual Remedy & Sacred Offering';
  const lower = cat.toLowerCase();
  if (lower.includes('প্রেম') || lower.includes('love') || lower.includes('দাম্পত্য')) return 'Love, Marriage & Relationships';
  if (lower.includes('শত্রু') || lower.includes('enemy') || lower.includes('সুরক্ষা')) return 'Enemy Subjugation & Protection';
  if (lower.includes('ব্যবসা') || lower.includes('business') || lower.includes('অর্থ') || lower.includes('wealth')) return 'Business Prosperity & Wealth Flow';
  if (lower.includes('চাকরি') || lower.includes('career') || lower.includes('কর্ম')) return 'Career, Employment & Legal Victory';
  if (lower.includes('স্বাস্থ্য') || lower.includes('health') || lower.includes('রোগ')) return 'Physical & Spiritual Healing';
  if (lower.includes('গুরুদক্ষিণা') || lower.includes('dakshina')) return 'Guru Dakshina & Sacred Initiation';

  const ascii = toCleanAscii(cat);
  return ascii || 'Spiritual Consultation & Remedy';
};

/**
 * Parses and formats customization options into clean, readable English bullet points.
 */
const getCleanSpecs = (summary?: string): string[] => {
  if (!summary) {
    return [
      'Ritual Intensity: Standard Sanctum Sadhana (24-48 Hours Initiation)',
      'Sanctum Resolution: Dedicated Third-Party Discord & Obstacle Removal',
      'Reporting Mode: Direct Confidential WhatsApp Voice & Text Guidance',
      'Sacred Protection: Sanctified Kamakhya Yantra & Ritual Video Proof',
    ];
  }

  const parts = summary.split('|').map((s) => s.trim()).filter(Boolean);
  const result: string[] = [];

  parts.forEach((p) => {
    let s = p;
    s = s.replace(/তীব্রতা\s*:/gi, 'Ritual Intensity:');
    s = s.replace(/সংকল্প\s*:/gi, 'Sanctum Target:');
    s = s.replace(/মাধ্যম\s*:/gi, 'Delivery Mode:');
    s = s.replace(/সুরক্ষা\s*:/gi, 'Sacred Kawach:');

    s = s.replace(/২৪-৪৮ ঘণ্টার বিশেষ ক্রিয়া/g, '24-48 Hours Intensive Rite');
    s = s.replace(/২৪-৪৮ ঘণ্টার ক্রিয়া/g, '24-48 Hours Rite');
    s = s.replace(/দ্রুত সমস্যার স্থায়ী নিরসন ও ভুল বোঝাবুঝি মোচন/g, 'Permanent Discord & Obstacle Removal');
    s = s.replace(/তৃতীয় ব্যক্তির কুপ্রভাব চিরতরে দূর/g, 'Third-Party Interference Neutralization');
    s = s.replace(/গোপন হোয়াটসঅ্যাপ ভয়েস নোট ও টেক্সট রিপোর্ট/g, 'Confidential WhatsApp Voice & Text Guidance');
    s = s.replace(/ডিজিটাল তন্ত্রযন্ত্র ও যজ্ঞ ভিডিও প্রমাণ/g, 'Sanctified Yantra & Maha-Yajna Video Proof');
    s = s.replace(/সিদ্ধ কামাখ্যা কবচ হোম ডেলিভারি/g, 'Blessed Kamakhya Kawach Sanctum Dispatch');
    s = s.replace(/কুরিয়ার মারফত/g, 'Courier Delivery');

    const clean = toCleanAscii(s);
    if (clean && clean !== ':') {
      result.push(clean);
    }
  });

  if (result.length === 0) {
    result.push('Ritual Intensity: Standard Sanctum Sadhana (24-48 Hours Initiation)');
    result.push('Sanctum Resolution: Astrological Chart Analysis & Sacred Rite');
  }

  return result;
};

export const generateInvoicePDF = (order: ConsultationRequest, settings: SiteSettings) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // 1. TOP HEADER BAR (Deep Sanctum Noir & Crimson)
  doc.setFillColor(15, 8, 18); // #0f0812
  doc.rect(0, 0, pageWidth, 40, 'F');

  // Red Accent Separator
  doc.setFillColor(185, 28, 28); // #b91c1c
  doc.rect(0, 40, pageWidth, 2, 'F');

  // RENDER LOGO (Trishul Yantra Emblem)
  const logoDataUrl = createLogoDataUrl();
  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, 'PNG', 14, 6, 22, 26.4);
    } catch {
      // Fallback: Continue without image
    }
  }

  // BRAND TITLE & TAGLINES
  doc.setTextColor(239, 68, 68); // Red
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(21);
  doc.text(toCleanAscii(settings.websiteName, 'KALAA JADU'), 40, 18);

  doc.setTextColor(244, 244, 245); // zinc-100
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(toCleanAscii(settings.taglineEn, 'Tantra • Mantra • Black Magic Specialist'), 40, 25);

  doc.setTextColor(161, 161, 170); // zinc-400
  doc.setFontSize(8);
  doc.text('Sacred Kamakhya & Tarapith Sanctum Spiritual Remedies', 40, 31);

  // RIGHT SIDE: OFFICIAL SANCTUM CONTACT
  doc.setFontSize(8);
  doc.setTextColor(212, 212, 216);
  doc.text(`Helpline: ${toCleanAscii(settings.phone, '+91 98765 43210')}`, pageWidth - 14, 15, { align: 'right' });
  doc.text(`WhatsApp: ${toCleanAscii(settings.whatsappNumber, '+91 98765 43210')}`, pageWidth - 14, 20, { align: 'right' });
  doc.text(`Email: ${toCleanAscii(settings.email, 'contact@kalaajadu.com')}`, pageWidth - 14, 25, { align: 'right' });
  doc.text('Sanctum: Kolkata / Tarapith, West Bengal', pageWidth - 14, 30, { align: 'right' });

  // 2. RECEIPT TITLE & ORDER META
  let y = 50;
  doc.setTextColor(24, 24, 27); // zinc-900
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text('OFFICIAL GURU DAKSHINA RECEIPT', 14, y);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Confidential Tantric Consultation & Sacred Rite Order', 14, y + 5.5);

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(22, 163, 74); // emerald-600
  doc.text('Sanctum Verification Code: KJD-AUTH-2026 • Registered Devotee Record', 14, y + 10.5);

  // ORDER META BOX (Right side)
  const orderId = order.orderId || order.id || 'ORD-2026-1001';
  const orderDate = new Date(order.createdAt || Date.now()).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  doc.setFillColor(244, 244, 245);
  doc.roundedRect(pageWidth - 78, 45, 64, 18, 2, 2, 'F');
  doc.setDrawColor(228, 228, 231);
  doc.roundedRect(pageWidth - 78, 45, 64, 18, 2, 2, 'S');

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(71, 85, 105);
  doc.text('ORDER ID:', pageWidth - 74, 51);
  doc.setTextColor(185, 28, 28);
  doc.setFontSize(9);
  doc.text(`#${orderId}`, pageWidth - 74, 56);

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(`DATE: ${orderDate}`, pageWidth - 74, 61);

  // Divider Line
  y = 66;
  doc.setDrawColor(228, 228, 231);
  doc.line(14, y, pageWidth - 14, y);

  // 3. TWO-COLUMN: CLIENT DETAILS & SANCTUM SERVICE ASSIGNMENT
  y = 73;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(24, 24, 27);
  doc.text('CLIENT DETAILS', 14, y);
  doc.text('SANCTUM SERVICE ASSIGNMENT', 110, y);

  y += 5.5;
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(82, 82, 91);

  // Client Details Column
  doc.text('Full Name:', 14, y);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(24, 24, 27);
  const clientName = toCleanAscii(order.fullName, 'Venerated Devotee');
  doc.text(clientName, 42, y);

  y += 5.5;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(82, 82, 91);
  doc.text('Phone Number:', 14, y);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(24, 24, 27);
  doc.text(toCleanAscii(order.phone, 'N/A'), 42, y);

  y += 5.5;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(82, 82, 91);
  doc.text('WhatsApp:', 14, y);
  doc.setTextColor(24, 24, 27);
  doc.text(toCleanAscii(order.whatsapp || order.phone, 'N/A'), 42, y);

  // Service Details Column (Right Column)
  let yRight = 78.5;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(82, 82, 91);
  doc.text('Service:', 110, yRight);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(185, 28, 28);
  const cleanServiceName = getCleanServiceName(order.serviceName, order.serviceId);
  doc.text(cleanServiceName, 134, yRight);

  yRight += 5.5;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(82, 82, 91);
  doc.text('Category:', 110, yRight);
  doc.setTextColor(24, 24, 27);
  const cleanCategory = getCleanCategoryName(order.problemCategory);
  doc.text(cleanCategory, 134, yRight);

  yRight += 5.5;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(82, 82, 91);
  doc.text('Confidentiality:', 110, yRight);
  doc.setTextColor(16, 185, 129); // emerald
  doc.setFont('helvetica', 'bold');
  doc.text('100% Strict & Encrypted', 134, yRight);

  // 4. SELECTED SERVICE SPECIFICATIONS BOX
  y = 96;
  doc.setFillColor(250, 250, 250);
  doc.roundedRect(14, y, pageWidth - 28, 24, 2, 2, 'F');
  doc.setDrawColor(228, 228, 231);
  doc.roundedRect(14, y, pageWidth - 28, 24, 2, 2, 'S');

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(185, 28, 28);
  doc.text('SELECTED SERVICE CUSTOMIZATION SPECIFICATIONS', 19, y + 6);

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(63, 63, 70);

  const cleanSpecs = getCleanSpecs(order.selectedOptionsSummary);
  let specY = y + 11.5;
  cleanSpecs.slice(0, 3).forEach((spec) => {
    doc.text(`• ${spec}`, 19, specY);
    specY += 4.2;
  });

  const rawMsg = toCleanAscii(order.message);
  if (rawMsg) {
    const cleanMsg = rawMsg.length > 80 ? `${rawMsg.substring(0, 80)}...` : rawMsg;
    doc.setTextColor(113, 113, 122);
    doc.text(`Problem Note: "${cleanMsg}"`, 19, specY);
  }

  // 5. PAYMENT BREAKDOWN TABLE
  y = 124;
  doc.setFillColor(15, 8, 18);
  doc.rect(14, y, pageWidth - 28, 6.5, 'F');

  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('DESCRIPTION', 19, y + 4.5);
  doc.text('METHOD', 96, y + 4.5);
  doc.text('TRANSACTION / REF ID', 126, y + 4.5);
  doc.text('AMOUNT', pageWidth - 19, y + 4.5, { align: 'right' });

  // Table Row
  y += 6.5;
  doc.setFillColor(255, 255, 255);
  doc.rect(14, y, pageWidth - 28, 11.5, 'F');
  doc.setDrawColor(228, 228, 231);
  doc.line(14, y + 11.5, pageWidth - 14, y + 11.5);

  doc.setFontSize(8);
  doc.setTextColor(24, 24, 27);
  doc.setFont('helvetica', 'bold');
  doc.text('Fixed Guru Dakshina (Sacred Offering)', 19, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(113, 113, 122);
  doc.text('Sanctified Initiation & Yajna Offering', 19, y + 9);

  // Method
  doc.setFontSize(8);
  doc.setTextColor(24, 24, 27);
  const cleanMethod = toCleanAscii(order.paymentMethod, 'UPI / Cash');
  doc.text(cleanMethod, 96, y + 7);

  // Transaction ID
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(16, 185, 129); // emerald
  doc.text(toCleanAscii(order.transactionId, 'PENDING-VERIFY'), 126, y + 7);

  // Amount
  doc.setFontSize(9.5);
  doc.setTextColor(185, 28, 28);
  const amountVal = order.paymentAmount || 151;
  doc.text(`${amountVal} INR`, pageWidth - 19, y + 7, { align: 'right' });

  // Total Summary Row
  y += 14.5;
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(pageWidth - 80, y, 66, 13, 1.5, 1.5, 'F');
  doc.setDrawColor(228, 228, 231);
  doc.roundedRect(pageWidth - 80, y, 66, 13, 1.5, 1.5, 'S');

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text('Total Dakshina Paid:', pageWidth - 76, y + 5.5);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(185, 28, 28);
  doc.text(`${amountVal} INR`, pageWidth - 17, y + 5.5, { align: 'right' });

  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(16, 185, 129);
  doc.text('Status: Payment Received for Sanctum Verification', pageWidth - 76, y + 10);

  // 6. TERMS & CONDITIONS (SANCTUM REGULATIONS)
  y = 160;
  doc.setFillColor(253, 253, 254);
  doc.roundedRect(14, y, pageWidth - 28, 44, 2, 2, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, y, pageWidth - 28, 44, 2, 2, 'S');

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(185, 28, 28);
  doc.text('TERMS & CONDITIONS (SANCTUM REGULATIONS & SACRED PROTOCOLS)', 19, y + 6);

  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);

  let termY = y + 11.5;
  const terms = [
    '1. Nature of Guru Dakshina: The fixed Dakshina (151 INR) is a sanctified spiritual offering dedicated to consecrated yajna samagri, sacred firewood, and priest invocation. Once rites begin, the spiritual offering is non-refundable.',
    '2. 100% Strict Confidentiality: All devotee identities, birth details, astrological charts, and private matters remain permanently protected under Sanctum Seal. No information is ever shared with third parties.',
    '3. Ritual Initiation & Timeline: Consecrated rites commence within 24 to 48 hours following astrological review and dakshina confirmation under Guruji\'s direct supervision.',
    '4. Spiritual Guidance & Updates: Sacred ritual updates, astrological counsel, and video proof of yajna are transmitted exclusively through official WhatsApp (+91 9876543210).',
    '5. Sacred Faith & Scriptural Grounding: Tantric and Vedic rituals are spiritual practices rooted in ancient scriptures and faith. Manifestations occur in alignment with individual karma and divine grace.',
  ];

  terms.forEach((term) => {
    const splitTerm = doc.splitTextToSize(term, pageWidth - 38);
    doc.text(splitTerm, 19, termY);
    termY += splitTerm.length > 1 ? 6.2 : 5.2;
  });

  // 7. SACRED BLESSING & SIGNATURE & SANCTUM SEAL
  y = 208;
  doc.setFillColor(254, 242, 242); // red-50
  doc.roundedRect(14, y, pageWidth - 28, 52, 2, 2, 'F');
  doc.setDrawColor(254, 202, 202);
  doc.roundedRect(14, y, pageWidth - 28, 52, 2, 2, 'S');

  // Left column inside blessing box: Divine Blessing & Stamp Seal
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(153, 27, 27); // red-800
  doc.text('SACRED CONFIRMATION & GURUJI BLESSING:', 19, y + 6.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(80, 20, 20);
  doc.text('"Your sacred rite has been registered with utmost reverence and sanctity."', 19, y + 12);
  doc.text('(Tarapith & Kamakhya Maha-Yajna blessings are invoked for your prompt resolution.)', 19, y + 16.5);

  // SANCTUM STAMP SEAL IMAGE
  const sealDataUrl = createStampSealDataUrl();
  if (sealDataUrl) {
    try {
      doc.addImage(sealDataUrl, 'PNG', 26, y + 19, 28, 28);
    } catch {
      // Fallback
    }
  }

  // Right column inside blessing box: Guruji Signature
  const sigDataUrl = createSignatureDataUrl();
  if (sigDataUrl) {
    try {
      doc.addImage(sigDataUrl, 'PNG', pageWidth - 82, y + 10, 58, 22.5);
    } catch {
      // Fallback
    }
  }

  // Signature line and titles
  doc.setDrawColor(185, 28, 28);
  doc.line(pageWidth - 84, y + 35, pageWidth - 20, y + 35);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(24, 24, 27);
  doc.text('Tantrik Shri Bisu Nath', pageWidth - 52, y + 40, { align: 'center' });

  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(113, 113, 122);
  doc.text('Chief Sanctum Acharya • Tarapith Peeth', pageWidth - 52, y + 44, { align: 'center' });

  doc.setFontSize(7);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(185, 28, 28);
  doc.text('Authorized Sanctum Signatory & Grand Guru', pageWidth - 52, y + 48, { align: 'center' });

  // 8. FOOTER & VERIFICATION TRACKER
  y = pageHeight - 28;
  doc.setDrawColor(228, 228, 231);
  doc.line(14, y, pageWidth - 14, y);

  doc.setFontSize(7);
  doc.setTextColor(113, 113, 122);
  doc.setFont('helvetica', 'normal');
  doc.text('TRACK YOUR WORK STATUS: Visit the website and enter your Order ID into the "Track Order" portal.', 14, y + 5);
  doc.text('CONFIDENTIALITY NOTICE: All names, birth records, and astral diagnoses remain strictly between you and Guruji.', 14, y + 9.5);
  doc.text(`Generated on ${new Date().toISOString()} | KALAA JADU Official Digital Dispatch • Valid without physical stamp`, 14, y + 14);

  // Save the PDF
  doc.save(`KALAA_JADU_Invoice_${orderId}.pdf`);
};
