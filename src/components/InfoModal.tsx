import { useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';
import type { InfoModalType } from '../types/catalog';
import { buildConciergeWhatsAppUrl } from '../config/siteConfig';

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

const CONTENT: Record<
  Exclude<InfoModalType, null>,
  { eyebrow: string; title: string; paragraphs: string[] }
> = {
  shipping: {
    eyebrow: 'Global Logistics',
    title: 'Free Worldwide Insured Shipping',
    paragraphs: [
      'Every YX Timemaster order includes complimentary worldwide express delivery via FedEx, DHL, or triangular customs-safe courier lines to over 180 countries.',
      'Once your Quality Control (QC) photos and timegrapher videos are approved, dispatch takes 24–48 hours with live door-to-door tracking.',
      'All shipments are protected against transit loss or customs seizure with a complimentary reshipment guarantee.',
    ],
  },
  returns: {
    eyebrow: 'Client Protection',
    title: 'Easy 30-Day Returns & Exchanges',
    paragraphs: [
      'Unworn timepieces with intact protective stickers may be returned or exchanged within 30 days of delivery.',
      'Before your watch ever leaves our atelier, you receive high-resolution macro QC photos (dial alignment, bezel pip, date magnification, clasp engraving, and timegrapher amplitude). You may request a swap before dispatch at zero cost.',
    ],
  },
  qc: {
    eyebrow: 'Atelier Standards',
    title: '1:1 Super Clone QC & Secure Payments',
    paragraphs: [
      'Every timepiece in our 2,798-watch catalog is sourced from top-tier 1:1 workshops using 904L / 316L stainless steel, sapphire crystals, and super-clone automatic calibers.',
      'We accept PayPal, Western Union, and Alipay for fast, secure international settlement.',
    ],
  },
  faq: {
    eyebrow: 'Help Center',
    title: 'Frequently Asked Questions',
    paragraphs: [
      'How do I check pricing and availability? Click "Inquire via WhatsApp" on any timepiece or add multiple models to your Inquiry Bag — our concierge responds with current factory pricing and real QC stock photos.',
      'Are all original YX Timemaster products still here? Yes — all 2,798 watches across all 22 brands and their original SKUs (e.g. ROLEX_2, Cartier_1) are preserved in full.',
    ],
  },
  concierge: {
    eyebrow: 'Direct Specialist',
    title: 'WhatsApp Concierge Service',
    paragraphs: [
      'Need help comparing factories, movements, or wrist sizing? Message our horological concierge directly on WhatsApp for fast replies, live macro videos, and custom sourcing.',
    ],
  },
};

export function InfoModal({ type, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;
  const item = CONTENT[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-[#F2EFE7]/12 bg-[#0E1210] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4B886]">
              {item.eyebrow}
            </p>
            <h3 className="font-display mt-1 text-3xl text-[#F2EFE7]">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-full border border-[#F2EFE7]/15 p-1.5 text-[#98A29C] hover:text-[#F2EFE7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#C9CFCB]">
          {item.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#F2EFE7]/10 pt-5">
          <a
            href={buildConciergeWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F6E43] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#19945B]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Message Concierge</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-[#F2EFE7]/15 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-[#98A29C] hover:text-[#F2EFE7]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
