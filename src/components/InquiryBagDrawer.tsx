import { useEffect } from 'react';
import { X, Trash2, MessageCircle, ShoppingBag, Plus, Minus } from 'lucide-react';
import type { BagItem } from '../types/catalog';
import { buildBagWhatsAppUrl } from '../config/siteConfig';
import { WatchImage } from './WatchImage';

interface InquiryBagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (productId: number, delta: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
}

export function InquiryBagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: InquiryBagDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Inquiry Bag"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#F2EFE7]/12 bg-[#0E1210]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#F2EFE7]/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#D4B886]" />
            <h2 className="font-display text-2xl text-[#F2EFE7]">Inquiry Bag</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="cursor-pointer rounded-full border border-[#F2EFE7]/15 p-1.5 text-[#98A29C] hover:text-[#F2EFE7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-3 h-10 w-10 text-[#98A29C]/40" />
              <p className="font-display text-2xl text-[#F2EFE7]">Your Inquiry Bag is empty</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#98A29C]">
                Add any timepieces from our 2,798-watch archive to request bundled pricing,
                timegrapher results, and macro QC photos on WhatsApp.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3 rounded-2xl border border-[#F2EFE7]/10 bg-[#131815] p-3"
                >
                  <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl">
                    <WatchImage
                      src={product.images[0]?.thumb || product.images[0]?.src}
                      alt={product.originalModel}
                      brand={product.brand}
                      reference={product.originalReference}
                      sku={product.sku}
                      compact
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4B886]">
                      {product.brand} · {product.sku}
                    </p>
                    <p className="truncate font-display text-base text-[#F2EFE7]">
                      {product.originalModel}
                    </p>
                    <p className="truncate font-mono text-[10px] text-[#98A29C]">
                      {product.originalReference}
                    </p>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#F2EFE7]/12 bg-[#0D100E] px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="cursor-pointer p-0.5 text-[#98A29C] hover:text-white"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono text-xs text-[#F2EFE7]">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="cursor-pointer p-0.5 text-[#98A29C] hover:text-white"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="cursor-pointer p-1 text-[#98A29C] transition hover:text-red-400"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-[#F2EFE7]/10 p-5">
            <a
              href={buildBagWhatsAppUrl(items)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F6E43] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#0F6E43]/25 transition hover:bg-[#19945B]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send Selection via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onClear}
              className="w-full cursor-pointer py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#98A29C] transition hover:text-[#F2EFE7]"
            >
              Clear Bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
