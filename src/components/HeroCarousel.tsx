import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface HeroCarouselProps {
  totalProducts: number;
  totalBrands: number;
  onSelectBrand: (slug: string) => void;
}

export function HeroCarousel({
  totalProducts,
  totalBrands,
  onSelectBrand,
}: HeroCarouselProps) {
  const slides = SITE_CONFIG.editorialBanners;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const active = slides[index];

  return (
    <section
      id="featured"
      aria-label="Featured watch brands"
      className="relative overflow-hidden border-b border-[#F2EFE7]/10 bg-[#090B0A]"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="relative overflow-hidden rounded-3xl border border-[#F2EFE7]/12 bg-[#0E1310]">
          {/* Background Campaign Image */}
          <div className="grid min-h-[430px] grid-cols-1 lg:min-h-[480px] lg:grid-cols-12">
            {/* Left Editorial Content */}
            <div className="relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4B886]/35 bg-[#090B0A]/75 px-3.5 py-1 text-[10px] uppercase tracking-[0.22em] text-[#D4B886]">
                  <Sparkles className="h-3 w-3" />
                  <span>
                    {totalProducts.toLocaleString()} Watches · {totalBrands} Swiss Maisons
                  </span>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D4B886]">
                    {active.brand}
                  </p>
                  <h1 className="font-display mt-2 text-3xl font-medium leading-[1.12] text-[#F2EFE7] sm:text-4xl lg:text-5xl">
                    “{active.quote}”
                  </h1>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B2BAB5]">
                    {active.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectBrand(active.brandSlug)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0F6E43] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-lg shadow-[#0F6E43]/25 transition hover:bg-[#19945B]"
                  >
                    <span>{active.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href="#catalog"
                    className="inline-flex items-center rounded-full border border-[#F2EFE7]/18 bg-[#141A17]/80 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F2EFE7] transition hover:border-[#D4B886]/60 hover:text-[#D4B886]"
                  >
                    Browse All {totalProducts.toLocaleString()}
                  </a>
                </div>
              </div>

              {/* Clean Controls Row (Zero overlap with quote!) */}
              <div className="mt-8 flex items-center justify-between border-t border-[#F2EFE7]/10 pt-5">
                <div className="flex items-center gap-2">
                  {slides.map((s, i) => (
                    <button
                      key={s.brandSlug}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show ${s.brand} banner`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        i === index ? 'w-8 bg-[#D4B886]' : 'w-2 bg-[#F2EFE7]/25 hover:bg-[#F2EFE7]/50'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
                    aria-label="Previous featured brand"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F2EFE7]/15 bg-[#090B0A]/70 text-[#F2EFE7] transition hover:border-[#D4B886]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndex((i) => (i + 1) % slides.length)}
                    aria-label="Next featured brand"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F2EFE7]/15 bg-[#090B0A]/70 text-[#F2EFE7] transition hover:border-[#D4B886]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Campaign Visual */}
            <div className="relative min-h-[260px] overflow-hidden bg-[#090B0A] lg:col-span-6">
              <img
                key={active.image}
                src={active.image}
                alt={`${active.brand} campaign`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition duration-700"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E1310] via-transparent to-transparent lg:w-28" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
