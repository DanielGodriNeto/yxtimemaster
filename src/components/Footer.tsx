import { Globe, RefreshCw, MessageCircle, ShieldCheck, Crown } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { BrandInfo, InfoModalType } from '../types/catalog';

interface FooterProps {
  brands: BrandInfo[];
  onSelectBrand: (slug: string) => void;
  onOpenInfo: (type: InfoModalType) => void;
}

const ICONS = {
  shipping: Globe,
  returns: RefreshCw,
  concierge: MessageCircle,
  qc: ShieldCheck,
};

export function Footer({ brands, onSelectBrand, onOpenInfo }: FooterProps) {
  return (
    <footer className="border-t border-[#F2EFE7]/10 bg-[#070908]">
      {/* Trust Strip (Preserved & typo-fixed from original footer) */}
      <div className="border-b border-[#F2EFE7]/8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {SITE_CONFIG.trustPillars.map((pillar) => {
            const Icon = ICONS[pillar.id];
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onOpenInfo(pillar.id)}
                className="flex cursor-pointer items-start gap-3.5 rounded-2xl border border-[#F2EFE7]/8 bg-[#0E1210] p-4 text-left transition hover:border-[#D4B886]/40"
              >
                <div className="rounded-xl bg-[#0F6E43]/20 p-2.5 text-[#D4B886]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F2EFE7]">{pillar.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#98A29C]">{pillar.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-4 lg:col-span-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4B886]/45 bg-[#0F6E43]/25 text-[#D4B886]">
              <Crown className="h-4 w-4" />
            </span>
            <div className="leading-none">
              <span className="font-display block text-lg font-semibold tracking-[0.06em] text-[#F2EFE7]">
                YX TIMEMASTER
              </span>
              <span className="block text-[9px] uppercase tracking-[0.26em] text-[#D4B886]">
                Haute Horlogerie
              </span>
            </div>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#98A29C]">
            YX Timemaster — curated 1:1 super clone horology preserving all 2,798 references across
            22 Swiss and European maisons with detailed original model documentation and worldwide
            insured concierge delivery.
          </p>

          {/* Preserved Payment Logos */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {SITE_CONFIG.paymentLogos.map((p) => (
              <div
                key={p.name}
                className="rounded-lg border border-[#F2EFE7]/10 bg-white/95 px-2.5 py-1.5"
              >
                <img src={p.src} alt={p.name} className="h-4 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* All 22 Brands Links */}
        <div className="lg:col-span-5">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4B886]">
            All 22 Watchmakers
          </p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#98A29C] sm:grid-cols-3">
            {brands.map((b) => (
              <button
                key={b.slug}
                type="button"
                onClick={() => onSelectBrand(b.slug)}
                className="cursor-pointer text-left transition hover:text-[#F2EFE7]"
              >
                {b.name} <span className="font-mono text-[10px] opacity-60">({b.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Client Care Links (Replacing original 404 routes) */}
        <div className="lg:col-span-3">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4B886]">
            Client Care
          </p>
          <ul className="space-y-2 text-xs text-[#98A29C]">
            <li>
              <button
                type="button"
                onClick={() => onOpenInfo('shipping')}
                className="cursor-pointer transition hover:text-[#F2EFE7]"
              >
                Free Worldwide Shipping
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenInfo('returns')}
                className="cursor-pointer transition hover:text-[#F2EFE7]"
              >
                30-Day Returns & Exchanges
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenInfo('qc')}
                className="cursor-pointer transition hover:text-[#F2EFE7]"
              >
                1:1 Quality Control & Payments
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenInfo('faq')}
                className="cursor-pointer transition hover:text-[#F2EFE7]"
              >
                Frequently Asked Questions
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenInfo('concierge')}
                className="cursor-pointer transition hover:text-[#F2EFE7]"
              >
                WhatsApp Concierge
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#F2EFE7]/8 py-5 text-center text-[11px] text-[#98A29C]/75">
        © {new Date().getFullYear()} YX Timemaster. All 2,798 catalog timepieces &amp; 22 maisons
        preserved.
      </div>
    </footer>
  );
}
