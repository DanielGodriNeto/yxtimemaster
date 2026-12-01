import { useEffect, useState } from 'react';
import {
  X,
  MessageCircle,
  ShoppingBag,
  ShieldCheck,
  Globe,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import type { EnrichedProduct } from '../types/catalog';
import { buildProductWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { WatchImage } from './WatchImage';

interface ProductModalProps {
  product: EnrichedProduct | null;
  related: EnrichedProduct[];
  onClose: () => void;
  onAddToBag: (product: EnrichedProduct) => void;
  onSelectRelated: (product: EnrichedProduct) => void;
}

export function ProductModal({
  product,
  related,
  onClose,
  onAddToBag,
  onSelectRelated,
}: ProductModalProps) {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const images = product.images.length > 0 ? product.images : [];
  const activeImage = images[imgIdx]?.src || images[0]?.src || '';

  const specRows: Array<[string, string]> = [
    ['Original Inspiration', `${product.originalModel} (${product.originalReference})`],
    ['Collection', product.collection],
    ['Movement', product.specs.movement],
    ['Case Material', product.specs.caseMaterial],
    ['Dimensions', product.specs.diameter],
    ['Crystal', product.specs.crystal],
    ['Power Reserve', product.specs.powerReserve],
    ['Water Resistance', product.specs.waterResistance],
    ['Bracelet / Strap', product.specs.bracelet],
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.originalModel}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#F2EFE7]/12 bg-[#0E1210] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky float-right right-4 top-4 z-20 mr-4 mt-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F2EFE7]/15 bg-[#090B0A]/90 text-[#F2EFE7] transition hover:border-[#D4B886]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Main 2-Column Side-by-Side Layout (Fixes stacked 1600px layout bug) */}
        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12">
          {/* Left: High-Res Gallery */}
          <div className="space-y-3 lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#F2EFE7]/10 bg-[#080A09]">
              <WatchImage
                src={activeImage}
                alt={`${product.originalModel} view ${imgIdx + 1}`}
                brand={product.brand}
                reference={product.originalReference}
                sku={product.sku}
                className="h-full w-full object-contain"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-black/65 p-2 text-white backdrop-blur transition hover:bg-[#0F6E43]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setImgIdx((i) => (i + 1) % images.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-black/65 p-2 text-white backdrop-blur transition hover:bg-[#0F6E43]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] text-[#F2EFE7]">
                    {imgIdx + 1} / {images.length}
                  </span>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={img.src + i}
                    type="button"
                    onClick={() => setImgIdx(i)}
                    className={`h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border transition ${
                      i === imgIdx
                        ? 'border-[#0F6E43] ring-2 ring-[#0F6E43]/40'
                        : 'border-[#F2EFE7]/10 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <WatchImage
                      src={img.thumb}
                      alt={`Thumbnail ${i + 1}`}
                      brand={product.brand}
                      reference={product.originalReference}
                      sku={product.sku}
                      compact
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Horological Details & CTAs */}
          <div className="space-y-5 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#0F6E43]/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4CD18F]">
                  {product.brand}
                </span>
                <span className="rounded-full border border-[#D4B886]/35 px-3 py-1 font-mono text-[10px] text-[#D4B886]">
                  1:1 Super Clone Grade
                </span>
                <span className="font-mono text-[11px] text-[#98A29C]">SKU: {product.sku}</span>
              </div>

              <h2 className="font-display mt-3 text-3xl font-medium leading-tight text-[#F2EFE7] sm:text-4xl">
                {product.originalModel}
              </h2>

              <p className="mt-1 font-mono text-xs text-[#D4B886]">
                Original Reference Inspired By: {product.originalReference}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#C9CFCB]">{product.description}</p>

            {/* Primary Conversion Buttons */}
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <a
                href={buildProductWhatsAppUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0F6E43] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#0F6E43]/30 transition hover:bg-[#19945B]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Inquire & Price via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onAddToBag(product)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4B886]/45 bg-[#151A17] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B886] transition hover:bg-[#D4B886]/10"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag</span>
              </button>
            </div>

            {/* Technical Specifications Table */}
            <div className="rounded-2xl border border-[#F2EFE7]/10 bg-[#121714] p-4">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4B886]">
                Technical Specifications
              </p>
              <dl className="divide-y divide-[#F2EFE7]/6 text-xs">
                {specRows.map(([label, val]) => (
                  <div key={label} className="grid grid-cols-12 gap-2 py-2">
                    <dt className="col-span-5 text-[#98A29C]">{label}</dt>
                    <dd className="col-span-7 text-right font-medium text-[#F2EFE7]">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Preserved Guarantees & Payment Badges */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-[#98A29C]">
              <div className="rounded-xl border border-[#F2EFE7]/8 bg-[#121714] p-2.5">
                <Globe className="mx-auto mb-1 h-4 w-4 text-[#D4B886]" />
                Free Worldwide Shipping
              </div>
              <div className="rounded-xl border border-[#F2EFE7]/8 bg-[#121714] p-2.5">
                <RefreshCw className="mx-auto mb-1 h-4 w-4 text-[#D4B886]" />
                30-Day Easy Returns
              </div>
              <div className="rounded-xl border border-[#F2EFE7]/8 bg-[#121714] p-2.5">
                <ShieldCheck className="mx-auto mb-1 h-4 w-4 text-[#D4B886]" />
                Pre-Dispatch QC Photos
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F2EFE7]/8 pt-3 text-[11px] text-[#98A29C]">
              <div className="flex items-center gap-3">
                {SITE_CONFIG.paymentLogos.map((p) => (
                  <img
                    key={p.name}
                    src={p.src}
                    alt={p.name}
                    className="h-4 w-auto object-contain opacity-80"
                  />
                ))}
              </div>
              <a
                href={product.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#98A29C] transition hover:text-[#D4B886]"
              >
                <span>Original Archive Link</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Related Timepieces */}
        {related.length > 0 && (
          <div className="border-t border-[#F2EFE7]/10 px-5 py-6 sm:px-8">
            <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[#D4B886]">
              More from {product.brand}
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {related.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectRelated(rel)}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-[#F2EFE7]/10 bg-[#121714] text-left transition hover:border-[#D4B886]/50"
                >
                  <div className="aspect-square bg-[#080A09]">
                    {rel.images[0] && (
                      <img
                        src={rel.images[0].thumb}
                        alt={rel.originalModel}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="p-2.5">
                    <p className="truncate font-mono text-[10px] text-[#98A29C]">{rel.sku}</p>
                    <p className="truncate text-xs font-medium text-[#F2EFE7] group-hover:text-[#D4B886]">
                      {rel.originalModel}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
