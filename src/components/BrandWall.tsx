import brandLogosRaw from '../data/brandLogos.json';
import type { BrandInfo } from '../types/catalog';

interface BrandLogoEntry {
  type: 'svg' | 'img' | 'none';
  svg?: string;
  img?: string;
}

const BRAND_LOGOS = brandLogosRaw as Record<string, BrandLogoEntry>;

interface BrandWallProps {
  brands: BrandInfo[];
  selectedBrand: string;
  onSelectBrand: (slug: string) => void;
}

export function BrandWall({ brands, selectedBrand, onSelectBrand }: BrandWallProps) {
  return (
    <section id="brands" className="border-b border-[#F2EFE7]/10 bg-[#0D100E] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D4B886]">
              All 22 Original Maisons Preserved
            </p>
            <h2 className="font-display mt-1 text-3xl font-medium text-[#F2EFE7] sm:text-4xl">
              Brands
            </h2>
          </div>

          {selectedBrand !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectBrand('all')}
              className="self-start cursor-pointer rounded-full border border-[#D4B886]/40 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[#D4B886] transition hover:bg-[#D4B886]/10 sm:self-auto"
            >
              Show All 22 Brands
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {brands.map((brand) => {
            const active = selectedBrand === brand.slug;
            const logo = BRAND_LOGOS[brand.slug];

            return (
              <button
                key={brand.slug}
                type="button"
                onClick={() => onSelectBrand(active ? 'all' : brand.slug)}
                aria-label={`${brand.name} (${brand.count} watches)`}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition duration-200 ${
                  active
                    ? 'border-[#0F6E43] bg-[#0F6E43]/20 ring-2 ring-[#0F6E43]/40'
                    : 'border-[#F2EFE7]/10 bg-[#121614] hover:border-[#D4B886]/50'
                }`}
              >
                {/* Original Brand Symbol / Emblem Plaque */}
                <div className="flex h-20 w-full items-center justify-center bg-[#F8F7F4] px-4 py-3 transition group-hover:bg-white">
                  {logo?.type === 'svg' && logo.svg ? (
                    <div
                      className="flex h-full w-full items-center justify-center [&>svg]:max-h-11 [&>svg]:max-w-full [&>svg]:w-auto"
                      dangerouslySetInnerHTML={{ __html: logo.svg }}
                    />
                  ) : logo?.type === 'img' && logo.img ? (
                    <img
                      src={logo.img}
                      alt={brand.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`max-h-11 max-w-full object-contain ${
                        brand.slug === 'panerai' ? 'invert brightness-0' : ''
                      }`}
                    />
                  ) : (
                    <span className="font-display text-base font-semibold text-[#111]">
                      {brand.name}
                    </span>
                  )}
                </div>

                {/* Brand Meta Footer */}
                <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                  <span className="truncate text-xs font-medium text-[#F2EFE7] group-hover:text-[#D4B886]">
                    {brand.name}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      active ? 'bg-[#0F6E43] text-white' : 'bg-[#1B221E] text-[#D4B886]'
                    }`}
                  >
                    {brand.count}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
