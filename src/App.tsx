import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { BrandWall } from './components/BrandWall';
import { CatalogSection, type SortMode } from './components/CatalogSection';
import { ProductModal } from './components/ProductModal';
import { InquiryBagDrawer } from './components/InquiryBagDrawer';
import { InfoModal } from './components/InfoModal';
import { Footer } from './components/Footer';
import { enrichProduct, getEnrichedBrands } from './data/enrichment';
import type { BagItem, EnrichedProduct, InfoModalType, RawProduct } from './types/catalog';

const PAGE_SIZE = 24;
const BAG_STORAGE_KEY = 'yxtimemaster_inquiry_bag_v2';

function readInitialQuery() {
  const params = new URLSearchParams(window.location.search);
  return {
    brand: params.get('brand') || 'all',
    q: params.get('q') || '',
    page: Math.max(1, parseInt(params.get('page') || '1', 10) || 1),
  };
}

export function App() {
  const brands = useMemo(() => getEnrichedBrands(), []);
  const initial = useMemo(() => readInitialQuery(), []);

  const [catalog, setCatalog] = useState<EnrichedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState(initial.brand);
  const [searchQuery, setSearchQuery] = useState(initial.q);
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [page, setPage] = useState(initial.page);

  const [activeProduct, setActiveProduct] = useState<EnrichedProduct | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [bag, setBag] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BagItem[]) : [];
    } catch {
      return [];
    }
  });

  // Load all 2,798 preserved products
  useEffect(() => {
    let cancelled = false;
    fetch('./data/catalog.json')
      .then((res) => res.json())
      .then((raw: RawProduct[]) => {
        if (cancelled) return;
        setCatalog(raw.map(enrichProduct));
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist Inquiry Bag
  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  // Sync URL query params without reloading
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedBrand !== 'all') params.set('brand', selectedBrand);
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (page > 1) params.set('page', String(page));
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  }, [selectedBrand, searchQuery, page]);

  // Filter & Sort 2,798 products
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = catalog.filter((item) => {
      if (selectedBrand !== 'all' && item.brandSlug !== selectedBrand) return false;
      if (!q) return true;
      return (
        item.brand.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.originalModel.toLowerCase().includes(q) ||
        item.originalReference.toLowerCase().includes(q) ||
        item.collection.toLowerCase().includes(q)
      );
    });

    if (sortMode === 'brand-asc') {
      return [...list].sort((a, b) => a.brand.localeCompare(b.brand) || a.sku.localeCompare(b.sku));
    }
    if (sortMode === 'sku-asc') {
      return [...list].sort((a, b) => a.sku.localeCompare(b.sku));
    }
    if (sortMode === 'photos-desc') {
      return [...list].sort((a, b) => b.images.length - a.images.length);
    }
    return list;
  }, [catalog, selectedBrand, searchQuery, sortMode]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  const relatedProducts = useMemo(() => {
    if (!activeProduct) return [];
    return catalog
      .filter((p) => p.brandSlug === activeProduct.brandSlug && p.id !== activeProduct.id)
      .slice(0, 4);
  }, [catalog, activeProduct]);

  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectBrand = (slug: string, shouldScroll = true) => {
    setSelectedBrand(slug);
    setPage(1);
    if (shouldScroll) scrollToCatalog();
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    scrollToCatalog();
  };

  const handleAddToBag = (product: EnrichedProduct) => {
    setBag((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setToast(`Added ${product.originalModel} (${product.sku}) to Inquiry Bag`);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleUpdateQty = (productId: number, delta: number) => {
    setBag((prev) =>
      prev
        .map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveFromBag = (productId: number) => {
    setBag((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="top" className="min-h-screen bg-[#090B0A] text-[#F2EFE7]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onJumpToCatalog={scrollToCatalog}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenInfo={setInfoModal}
        totalProducts={catalog.length || 2798}
      />

      <main>
        <HeroCarousel
          totalProducts={catalog.length || 2798}
          totalBrands={brands.length}
          onSelectBrand={(slug) => handleSelectBrand(slug, true)}
        />

        <BrandWall
          brands={brands}
          selectedBrand={selectedBrand}
          onSelectBrand={(slug) => handleSelectBrand(slug, true)}
        />

        <CatalogSection
          products={paginated}
          totalFiltered={filtered.length}
          loading={loading}
          brands={brands}
          selectedBrand={selectedBrand}
          onSelectBrand={(slug) => handleSelectBrand(slug, false)}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          sortMode={sortMode}
          onSortChange={(m) => {
            setSortMode(m);
            setPage(1);
          }}
          page={safePage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onInspectProduct={setActiveProduct}
          onAddToBag={handleAddToBag}
        />
      </main>

      <Footer
        brands={brands}
        onSelectBrand={(slug) => handleSelectBrand(slug, true)}
        onOpenInfo={setInfoModal}
      />

      <ProductModal
        product={activeProduct}
        related={relatedProducts}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
        onSelectRelated={setActiveProduct}
      />

      <InquiryBagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromBag}
        onClear={() => setBag([])}
      />

      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />

      {/* Subtle Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full border border-[#0F6E43]/60 bg-[#0E1512]/95 px-5 py-2.5 text-xs font-medium text-[#F2EFE7] shadow-2xl backdrop-blur-md">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
