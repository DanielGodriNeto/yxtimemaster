export interface ProductImage {
  src: string;
  thumb: string;
}

export interface RawProduct {
  id: number;
  name: string;
  slug: string;
  sku: string;
  permalink: string;
  brand: string;
  brandSlug: string;
  images: ProductImage[];
}

export interface WatchSpecs {
  movement: string;
  caseMaterial: string;
  diameter: string;
  crystal: string;
  waterResistance: string;
  powerReserve: string;
  bracelet: string;
}

export interface EnrichedProduct extends RawProduct {
  originalModel: string;
  originalReference: string;
  collection: string;
  tagline: string;
  description: string;
  heritageNote: string;
  specs: WatchSpecs;
}

export interface BrandRaw {
  id: number;
  name: string;
  slug: string;
  count: number;
  permalink: string;
  image: string;
}

export interface BrandInfo extends BrandRaw {
  origin: string;
  founded: string;
  tagline: string;
  signatureCollection: string;
}

export interface BagItem {
  product: EnrichedProduct;
  quantity: number;
}

export type InfoModalType = 'shipping' | 'returns' | 'qc' | 'faq' | 'concierge' | null;
