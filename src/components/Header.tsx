import { Search, ShoppingBag, MessageCircle, Menu, X, Crown } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG, buildConciergeWhatsAppUrl } from '../config/siteConfig';
import type { InfoModalType } from '../types/catalog';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onJumpToCatalog: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenInfo: (type: InfoModalType) => void;
  totalProducts: number;
}

export function Header({
  searchQuery,
  onSearchChange,
  onJumpToCatalog,
  bagCount,
  onOpenBag,
  onOpenInfo,
  totalProducts,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onJumpToCatalog();
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F2EFE7]/10 bg-[#090B0A]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Refined Wordmark — replaces broken white-box PNG filter */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 focus:outline-none"
          aria-label={SITE_CONFIG.brandName}
        >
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
        </a>

        {/* Desktop Nav — single-line, zero overlap */}
        <nav className="hidden items-center gap-6 whitespace-nowrap text-[11px] uppercase tracking-[0.16em] text-[#98A29C] lg:flex">
          <a href="#featured" className="transition hover:text-[#F2EFE7]">
            Featured
          </a>
          <a href="#brands" className="transition hover:text-[#F2EFE7]">
            22 Brands
          </a>
          <a href="#catalog" className="transition hover:text-[#F2EFE7]">
            Catalog ({totalProducts.toLocaleString()})
          </a>
          <button
            type="button"
            onClick={() => onOpenInfo('qc')}
            className="cursor-pointer uppercase transition hover:text-[#F2EFE7]"
          >
            QC &amp; Shipping
          </button>
        </nav>

        {/* Search + Actions */}
        <div className="flex shrink-0 items-center gap-2.5">
          <form onSubmit={handleSearchSubmit} className="relative hidden xl:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#98A29C]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Rolex, Daytona, SKU..."
              className="w-48 rounded-full border border-[#F2EFE7]/12 bg-[#111513] py-1.5 pl-9 pr-4 text-xs text-[#F2EFE7] placeholder-[#98A29C]/70 transition focus:w-56 focus:border-[#0F6E43] focus:outline-none"
            />
          </form>

          <a
            href={buildConciergeWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#0F6E43]/60 bg-[#0F6E43]/20 px-3.5 py-1.5 text-xs font-medium text-[#F2EFE7] transition hover:bg-[#0F6E43] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Concierge</span>
          </a>

          <button
            type="button"
            onClick={onOpenBag}
            data-testid="open-bag-button"
            className="relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#F2EFE7]/15 bg-[#111513] px-3.5 py-1.5 text-xs font-medium text-[#F2EFE7] transition hover:border-[#D4B886]/60"
            aria-label="Open Inquiry Bag"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#D4B886]" />
            <span className="hidden sm:inline">Bag</span>
            <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0F6E43] px-1 font-mono text-[10px] text-white">
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F2EFE7]/15 p-2 text-[#F2EFE7] lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#F2EFE7]/10 bg-[#0D100E] px-4 py-4 lg:hidden">
          <form onSubmit={handleSearchSubmit} className="relative mb-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A29C]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search brand, original model, or SKU..."
              className="w-full rounded-full border border-[#F2EFE7]/15 bg-[#141917] py-2 pl-9 pr-4 text-sm text-[#F2EFE7] placeholder-[#98A29C]/70 focus:border-[#0F6E43] focus:outline-none"
            />
          </form>
          <div className="flex flex-col gap-3 text-xs uppercase tracking-[0.2em] text-[#F2EFE7]/90">
            <a href="#featured" onClick={() => setMobileOpen(false)} className="py-1">
              Featured Collections
            </a>
            <a href="#brands" onClick={() => setMobileOpen(false)} className="py-1">
              All 22 Brands
            </a>
            <a href="#catalog" onClick={() => setMobileOpen(false)} className="py-1">
              Full Catalog ({totalProducts.toLocaleString()})
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInfo('qc');
              }}
              className="py-1 text-left uppercase"
            >
              QC, Shipping &amp; Returns
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
