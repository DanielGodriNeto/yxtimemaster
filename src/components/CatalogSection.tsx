import { Search, SlidersHorizontal, Plus, Eye, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import type { BrandInfo, EnrichedProduct } from '../types/catalog';
import { WatchImage } from './WatchImage';

export type SortMode = 'featured' | 'brand-asc' | 'sku-asc' | 'photos-desc';

interface CatalogSectionProps {
  products: EnrichedProduct[];
  totalFiltered: number;
  loading: boolean;
  brands: BrandInfo[];
  selectedBrand: string;
  onSelectBrand: (slug: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortMode: SortMode;
  onSortChange: (m: SortMode) => void;
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
  onInspectProduct: (product: EnrichedProduct) => void;
  onAddToBag: (product: EnrichedProduct) => void;
}

export function CatalogSection({
  products,
  totalFiltered,
  loading,
  brands,
  selectedBrand,
  onSelectBrand,
  searchQuery,
  onSearchChange,
  sortMode,
  onSortChange,
  page,
  totalPages,
  onPageChange,
  onInspectProduct,
  onAddToBag,
}: CatalogSectionProps) {
  const activeBrand = brands.find((b) => b.slug === selectedBrand);

  const pageNumbers = (() => {
    const pages: number[] = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  })();

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header & Controls */}
      <div className="mb-8 flex flex-col gap-5 border-b border-[#F2EFE7]/10 pb-6">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D4B886]">
              Complete Preserved Archive
            </p>
            <h2 className="font-display mt-1 text-3xl font-medium text-[#F2EFE7] sm:text-4xl">
              {activeBrand ? `${activeBrand.name} Collection` : 'All Timepieces'}
            </h2>
            {activeBrand && (
              <p className="mt-1 text-xs text-[#98A29C]">
                {activeBrand.tagline} · {activeBrand.origin} (Est. {activeBrand.founded})
              </p>
            )}
          </div>

          <p className="font-mono text-xs text-[#98A29C]">
            Showing <span className="text-[#F2EFE7]">{totalFiltered.toLocaleString()}</span>{' '}
            {totalFiltered === 1 ? 'watch' : 'watches'}
            {totalPages > 1 ? ` · Page ${page} of ${totalPages}` : ''}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A29C]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by brand, original watch model, reference, or SKU..."
              className="w-full rounded-xl border border-[#F2EFE7]/12 bg-[#111513] py-2.5 pl-10 pr-4 text-sm text-[#F2EFE7] placeholder-[#98A29C]/70 focus:border-[#0F6E43] focus:outline-none"
            />
          </div>

          <div className="relative lg:col-span-4">
            <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A29C]" />
            <select
              value={selectedBrand}
              onChange={(e) => onSelectBrand(e.target.value)}
              aria-label="Filter by brand"
              className="w-full cursor-pointer appearance-none rounded-xl border border-[#F2EFE7]/12 bg-[#111513] py-2.5 pl-10 pr-8 text-sm text-[#F2EFE7] focus:border-[#0F6E43] focus:outline-none"
            >
              <option value="all">All 22 Brands (2,798)</option>
              {brands.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name} ({b.count})
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <select
              value={sortMode}
              onChange={(e) => onSortChange(e.target.value as SortMode)}
              aria-label="Sort products"
              className="w-full cursor-pointer appearance-none rounded-xl border border-[#F2EFE7]/12 bg-[#111513] px-4 py-2.5 text-sm text-[#F2EFE7] focus:border-[#0F6E43] focus:outline-none"
            >
              <option value="featured">Sort: Featured Archive</option>
              <option value="brand-asc">Sort: Brand (A–Z)</option>
              <option value="sku-asc">Sort: Catalog SKU (A–Z)</option>
              <option value="photos-desc">Sort: Most Gallery Photos</option>
            </select>
          </div>
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="animate-pulse overflow-hidden rounded-2xl border border-[#F2EFE7]/8 bg-[#111513]"
            >
              <div className="aspect-[4/5] bg-[#181F1B]" />
              <div className="space-y-2.5 p-4">
                <div className="h-3 w-20 rounded bg-[#1E2622]" />
                <div className="h-5 w-4/5 rounded bg-[#1E2622]" />
                <div className="h-3 w-1/2 rounded bg-[#1E2622]" />
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-3xl border border-[#F2EFE7]/10 bg-[#111513] px-6 py-16 text-center">
          <p className="font-display text-2xl text-[#F2EFE7]">No matching timepieces found</p>
          <p className="mt-2 text-sm text-[#98A29C]">
            Try clearing your search term or switching back to all 22 brands.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onSelectBrand('all');
            }}
            className="mt-5 cursor-pointer rounded-full bg-[#0F6E43] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#19945B]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          {/* Uniform Luxury Product Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => {
              const cover = product.images[0]?.thumb || product.images[0]?.src || '';
              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#F2EFE7]/10 bg-[#111513] transition duration-300 hover:border-[#D4B886]/45 hover:bg-[#151A17]"
                >
                  {/* Image Container — uniform 4:5 aspect fixes uneven original thumbnails */}
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[#0B0E0C] text-left"
                  >
                    <WatchImage
                      src={cover}
                      alt={`${product.originalModel} (${product.sku})`}
                      brand={product.brand}
                      reference={product.originalReference}
                      sku={product.sku}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090B0A]/80 via-transparent to-transparent opacity-60 transition group-hover:opacity-80" />

                    <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#D4B886] backdrop-blur-md">
                        {product.brand}
                      </span>
                      {product.images.length > 1 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-1 font-mono text-[10px] text-[#F2EFE7]/90 backdrop-blur-md">
                          <Images className="h-2.5 w-2.5" />
                          {product.images.length}
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-[#F2EFE7]/85">
                        SKU: {product.sku}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0F6E43]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white opacity-0 transition group-hover:opacity-100">
                        <Eye className="h-3 w-3" /> Inspect
                      </span>
                    </div>
                  </button>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#98A29C]">
                        Inspired by · {product.originalReference}
                      </p>
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="font-display mt-1 line-clamp-2 cursor-pointer text-left text-xl leading-snug text-[#F2EFE7] transition hover:text-[#D4B886]"
                      >
                        {product.originalModel}
                      </button>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#98A29C]">
                        {product.tagline}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2 border-t border-[#F2EFE7]/8 pt-3.5">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="flex-1 cursor-pointer rounded-xl border border-[#F2EFE7]/12 bg-[#171C19] py-2 text-xs font-medium text-[#F2EFE7] transition hover:border-[#D4B886]/50 hover:text-[#D4B886]"
                      >
                        Specs & Gallery
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToBag(product)}
                        title="Add to Inquiry Bag"
                        className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#0F6E43] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#19945B]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Bag</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Catalog pagination"
              className="mt-12 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => onPageChange(page - 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2EFE7]/12 bg-[#111513] px-4 py-2 text-xs text-[#F2EFE7] transition hover:border-[#D4B886]/50 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Prev
              </button>

              {pageNumbers[0] > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onPageChange(1)}
                    className="h-9 min-w-9 cursor-pointer rounded-full border border-[#F2EFE7]/12 bg-[#111513] px-3 font-mono text-xs text-[#98A29C] hover:text-[#F2EFE7]"
                  >
                    1
                  </button>
                  {pageNumbers[0] > 2 && <span className="px-1 text-[#98A29C]">…</span>}
                </>
              )}

              {pageNumbers.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => onPageChange(num)}
                  className={`h-9 min-w-9 cursor-pointer rounded-full px-3 font-mono text-xs transition ${
                    num === page
                      ? 'bg-[#0F6E43] font-semibold text-white'
                      : 'border border-[#F2EFE7]/12 bg-[#111513] text-[#98A29C] hover:border-[#D4B886]/50 hover:text-[#F2EFE7]'
                  }`}
                >
                  {num}
                </button>
              ))}

              {pageNumbers[pageNumbers.length - 1] < totalPages && (
                <>
                  {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
                    <span className="px-1 text-[#98A29C]">…</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onPageChange(totalPages)}
                    className="h-9 min-w-9 cursor-pointer rounded-full border border-[#F2EFE7]/12 bg-[#111513] px-3 font-mono text-xs text-[#98A29C] hover:text-[#F2EFE7]"
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => onPageChange(page + 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2EFE7]/12 bg-[#111513] px-4 py-2 text-xs text-[#F2EFE7] transition hover:border-[#D4B886]/50 disabled:cursor-not-allowed disabled:opacity-35"
              >
                Next <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}
