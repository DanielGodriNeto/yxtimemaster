import type { EnrichedProduct, BagItem } from '../types/catalog';

export const SITE_CONFIG = {
  brandName: 'YX Timemaster',
  tagline: 'Haute Horlogerie 1:1 Super Clone Atelier',
  // Set the real WhatsApp number in international format without "+" or spaces (e.g. "8613800138000" or "5511999999999").
  // When empty, WhatsApp buttons open https://wa.me/?text=... so the user can pick the contact or you can update this single field.
  whatsappNumber: '',
  contactEmail: 'concierge@yxtimemaster.com',
  originalSiteUrl: 'https://yxtimemaster.com',
  logoUrl:
    'https://yxtimemaster.com/wp-content/uploads/2026/07/timemaster-yx-header-logo-compact.png',
  paymentLogos: [
    {
      name: 'PayPal',
      src: 'https://yxtimemaster.com/wp-content/uploads/2026/07/PayPal_Logo_Alternative_1-300x78.png',
    },
    {
      name: 'Western Union',
      src: 'https://yxtimemaster.com/wp-content/uploads/2026/07/Western_Union_id7wkCZMyp_1-300x34.png',
    },
    {
      name: 'Alipay',
      src: 'https://yxtimemaster.com/wp-content/uploads/2026/07/Alipay_Logo_1-300x75.png',
    },
  ],
  // Preserved editorial banners from the original yxtimemaster.com homepage carousel
  editorialBanners: [
    {
      brand: 'Rolex',
      brandSlug: 'rolex',
      quote: 'A Crown for Every Achievement.',
      subtitle: 'Oyster Perpetual, Submariner, Daytona & Land-Dweller Heritage',
      cta: 'Explore Rolex Collection',
      image:
        'https://yxtimemaster.com/wp-content/uploads/2026/07/rolex-land-dweller-banner.jpg',
      accent: '#0F6E43',
    },
    {
      brand: 'Patek Philippe',
      brandSlug: 'patek-philippe',
      quote:
        'You never actually own a Patek Philippe. You merely look after it for the next generation.',
      subtitle: 'Nautilus, Aquanaut, Cubitus & Grand Complications',
      cta: 'Explore Patek Philippe',
      image:
        'https://yxtimemaster.com/wp-content/uploads/2026/07/patek-philippe-cubitus-banner.jpg',
      accent: '#7D6846',
    },
    {
      brand: 'Cartier',
      brandSlug: 'cartier',
      quote: 'The Art of Being Unique.',
      subtitle: 'Santos, Tank, Ballon Bleu & Panthère Icons',
      cta: 'Explore Cartier Collection',
      image:
        'https://yxtimemaster.com/wp-content/uploads/2026/07/cartier-panthere-campaign-banner.jpg',
      accent: '#8B2635',
    },
  ],
  trustPillars: [
    {
      id: 'shipping' as const,
      title: 'Free Worldwide Shipping',
      subtitle: 'Insured express courier with full tracking to 180+ countries',
    },
    {
      id: 'returns' as const,
      title: 'Easy 30-Day Returns',
      subtitle: 'Hassle-free exchange & pre-shipment QC photo approval',
    },
    {
      id: 'concierge' as const,
      title: 'Direct WhatsApp Concierge',
      subtitle: 'Instant specialist reply for pricing, QC videos & availability',
    },
    {
      id: 'qc' as const,
      title: '100% Secure Checkout',
      subtitle: 'PayPal, Western Union & Alipay accepted worldwide',
    },
  ],
};

export function buildProductWhatsAppUrl(product: EnrichedProduct): string {
  const message = [
    `Hello YX Timemaster Concierge,`,
    `I would like pricing, availability, and QC photos for this timepiece:`,
    ``,
    `• Catalog SKU: ${product.sku}`,
    `• Brand: ${product.brand}`,
    `• Inspired by: ${product.originalModel} (${product.originalReference})`,
    `• Reference Link: ${product.permalink}`,
  ].join('\n');

  const encoded = encodeURIComponent(message);
  return SITE_CONFIG.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

export function buildBagWhatsAppUrl(items: BagItem[]): string {
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.brand} — ${item.product.originalModel} (${item.product.originalReference}) | SKU: ${item.product.sku} × ${item.quantity}`
  );
  const message = [
    `Hello YX Timemaster Concierge,`,
    `I would like a quote and QC photos for my selected timepieces:`,
    ``,
    ...lines,
  ].join('\n');

  const encoded = encodeURIComponent(message);
  return SITE_CONFIG.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

export function buildConciergeWhatsAppUrl(customMessage?: string): string {
  const msg =
    customMessage ||
    'Hello YX Timemaster Concierge, I would like assistance choosing a 1:1 timepiece from your catalog.';
  const encoded = encodeURIComponent(msg);
  return SITE_CONFIG.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}
