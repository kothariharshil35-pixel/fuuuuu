import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Armchair, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { CATEGORY_OPTIONS, PIECES } from './data/pieces';
import { CategoryFilter, MaterialKey, QuoteItem } from './types/catalogue';
import { AppRoute, navigateTo, parseRoute } from './lib/router';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CraftMarquee } from './components/CraftMarquee';
import { FilterSidebar } from './components/FilterSidebar';
import { ProductCard } from './components/ProductCard';
import { JournalSection } from './components/JournalSection';
import { JournalIndexPage } from './components/JournalIndexPage';
import { JournalArticlePage } from './components/JournalArticlePage';
import { PieceDetailPage } from './components/PieceDetailPage';
import { GalleryIndexPage } from './components/GalleryIndexPage';
import { GalleryPlatePage } from './components/GalleryPlatePage';
import { MaterialsPage } from './components/MaterialsPage';
import { JoineryPage } from './components/JoineryPage';
import { CraftSection } from './components/CraftSection';
import { Footer } from './components/Footer';
import { QuoteDrawer } from './components/QuoteDrawer';
import {
  CursorAura,
  MaskedHeadline,
  ScrollProgressBar,
  ScrollReveal,
} from './components/MotionPrimitives';

const QUOTE_STORAGE_KEY = 'alder_loom_quote_list_v1';

function loadInitialQuoteList(): QuoteItem[] {
  try {
    const saved = localStorage.getItem(QUOTE_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is QuoteItem =>
            typeof item?.pieceId === 'string' &&
            typeof item?.finishName === 'string' &&
            typeof item?.qty === 'number' &&
            item.qty > 0
        );
      }
    }
  } catch {
    // ignore storage errors
  }
  return [{ pieceId: 'soren', finishName: 'Oiled Walnut', qty: 1 }];
}

function buildInitialFinishes(): Record<string, string> {
  const finishes: Record<string, string> = {};
  for (const piece of PIECES) {
    finishes[piece.id] = piece.swatches[0]?.name ?? '';
  }
  return finishes;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.pathname));
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeMaterials, setActiveMaterials] = useState<Set<MaterialKey>>(() => new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVersion, setFilterVersion] = useState(0);

  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, string>>(
    buildInitialFinishes
  );
  const [quoteList, setQuoteList] = useState<QuoteItem[]>(loadInitialQuoteList);
  const [swatchBoxIncluded, setSwatchBoxIncluded] = useState(false);
  const [badgePulseKey, setBadgePulseKey] = useState(0);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route.page === 'home') {
      document.title =
        'Alder & Loom — Made-to-Order Solid Walnut & Linen Furniture Catalogue';
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else if (route.page === 'catalogue') {
      document.title = 'Furniture Catalogue — Alder & Loom';
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [route.page]);

  useEffect(() => {
    try {
      localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quoteList));
    } catch {
      // ignore storage errors
    }
  }, [quoteList]);

  const filteredPieces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PIECES.filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchMat =
        activeMaterials.size === 0 || p.materials.some((m) => activeMaterials.has(m));
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.materialLabel.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return matchCat && matchMat && matchQ;
    });
  }, [activeCategory, activeMaterials, searchQuery]);

  const quoteTotalCount = useMemo(
    () => quoteList.reduce((sum, item) => sum + item.qty, 0),
    [quoteList]
  );

  const hasActiveFilters =
    activeCategory !== 'all' || activeMaterials.size > 0 || searchQuery.trim().length > 0;

  const handleSelectCategory = (cat: CategoryFilter) => {
    setActiveCategory(cat);
    setFilterVersion((v) => v + 1);
  };

  const handleToggleMaterial = (material: MaterialKey) => {
    setActiveMaterials((prev) => {
      const next = new Set(prev);
      if (next.has(material)) next.delete(material);
      else next.add(material);
      return next;
    });
    setFilterVersion((v) => v + 1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setFilterVersion((v) => v + 1);
  };

  const handleClearFilters = () => {
    setActiveCategory('all');
    setActiveMaterials(new Set());
    setSearchQuery('');
    setFilterVersion((v) => v + 1);
  };

  const handleSelectFinish = (pieceId: string, finishName: string) => {
    setSelectedFinishes((prev) => ({ ...prev, [pieceId]: finishName }));
  };

  const handleAddToQuote = (pieceId: string, finishName: string) => {
    const piece = PIECES.find((p) => p.id === pieceId);
    setQuoteList((prev) => {
      const existing = prev.find(
        (item) => item.pieceId === pieceId && item.finishName === finishName
      );
      if (existing) {
        return prev.map((item) =>
          item.pieceId === pieceId && item.finishName === finishName
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { pieceId, finishName, qty: 1 }];
    });
    setBadgePulseKey((k) => k + 1);
    if (piece) {
      showToast(`Added ${piece.name} (${finishName}) to Quote List`);
    }
  };

  const handleUpdateQty = (pieceId: string, finishName: string, delta: number) => {
    setQuoteList((prev) =>
      prev
        .map((item) =>
          item.pieceId === pieceId && item.finishName === finishName
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
    setBadgePulseKey((k) => k + 1);
  };

  const handleRemoveItem = (pieceId: string, finishName: string) => {
    setQuoteList((prev) =>
      prev.filter((item) => !(item.pieceId === pieceId && item.finishName === finishName))
    );
    setBadgePulseKey((k) => k + 1);
  };

  const getPieceQuoteQty = (pieceId: string) =>
    quoteList
      .filter((item) => item.pieceId === pieceId)
      .reduce((sum, item) => sum + item.qty, 0);

  const renderCatalogueCollection = (isStandalonePage: boolean) => (
    <section
      id="catalogue"
      aria-labelledby="catalogue-heading"
      className={`max-w-[1280px] mx-auto px-6 lg:px-8 ${isStandalonePage ? 'pt-8 pb-20' : 'py-16'}`}
    >
      {isStandalonePage ? (
        <div className="mb-10 pb-8 border-b border-light-outline-variant flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="animate-hero-1 font-mono text-mono-sm text-accent tracking-wide inline-block mb-2">
              Made-to-Order Collection · /catalogue
            </span>
            <MaskedHeadline
              id="catalogue-heading"
              as="h1"
              lines={['Six heirloom forms,', 'built to spec.']}
              className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface font-normal"
            />
            <p className="animate-hero-2 font-body text-body-lg text-light-on-surface-variant mt-3">
              Filter by room category or timber finish, inspect dedicated spec pages, and build an
              itemized quote request.
            </p>
          </div>
          <div
            className="animate-hero-3 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by furniture category"
          >
            {CATEGORY_OPTIONS.map((option) => {
              const isSelected = activeCategory === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectCategory(option.value)}
                  className={`inline-flex items-center px-4 py-1.5 min-h-[34px] rounded-full font-body text-label-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary border border-light-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:bg-light-surface-container-low'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2
                id="catalogue-heading"
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface font-normal"
              >
                Made-to-Order Collection
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                Filter by room category or timber finish, open dedicated spec pages, and add pieces
                to your quote list.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter by furniture category"
            >
              {CATEGORY_OPTIONS.map((option) => {
                const isSelected = activeCategory === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectCategory(option.value)}
                    className={`inline-flex items-center px-4 py-1.5 min-h-[34px] rounded-full font-body text-label-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary border border-light-primary'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:bg-light-surface-container-low'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <FilterSidebar
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          activeMaterials={activeMaterials}
          onToggleMaterial={handleToggleMaterial}
          filteredCount={filteredPieces.length}
          totalCount={PIECES.length}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
        />

        <div className="lg:col-span-9">
          {filteredPieces.length > 0 ? (
            <div
              key={filterVersion}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch"
            >
              {filteredPieces.map((piece, idx) => (
                <ProductCard
                  key={piece.id}
                  piece={piece}
                  index={idx}
                  selectedFinish={selectedFinishes[piece.id] ?? piece.swatches[0].name}
                  onSelectFinish={(finish) => handleSelectFinish(piece.id, finish)}
                  quoteQty={getPieceQuoteQty(piece.id)}
                  onAddToQuote={() =>
                    handleAddToQuote(
                      piece.id,
                      selectedFinishes[piece.id] ?? piece.swatches[0].name
                    )
                  }
                />
              ))}
            </div>
          ) : (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-10 text-center flex flex-col items-center gap-4">
              <Armchair
                className="w-8 h-8 text-light-on-surface-variant stroke-[1.5]"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-md text-light-on-surface font-normal">
                  No matching pieces
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Try clearing a material filter or searching a broader timber species.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-4 py-2 min-h-[40px] rounded-sm bg-light-primary text-light-on-primary font-body text-label-sm font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface text-light-on-surface relative">
      <div className="paper-grain" aria-hidden="true" />
      <ScrollProgressBar />
      <CursorAura />

      <Header
        route={route}
        quoteCount={quoteTotalCount}
        badgePulseKey={badgePulseKey}
        onOpenQuoteDrawer={() => setIsDrawerOpen(true)}
      />

      <main className="flex-1 relative z-10">
        {route.page === 'home' && (
          <div key="home" className="animate-page-enter">
            <Hero onRequestQuote={() => setIsDrawerOpen(true)} />
            <CraftMarquee />
            {renderCatalogueCollection(false)}
            <JournalSection />
            <CraftSection
              swatchBoxIncluded={swatchBoxIncluded}
              onToggleSwatchBox={() => setSwatchBoxIncluded((prev) => !prev)}
            />
          </div>
        )}

        {route.page === 'catalogue' && (
          <div key="catalogue" className="animate-page-enter">
            <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-6">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant"
              >
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/');
                  }}
                  className="hover:text-light-primary transition-colors inline-flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Home</span>
                </a>
                <span aria-hidden="true">/</span>
                <span className="text-light-on-surface" aria-current="page">
                  Catalogue
                </span>
              </nav>
            </div>
            {renderCatalogueCollection(true)}
          </div>
        )}

        {route.page === 'materials' && (
          <MaterialsPage
            key="materials"
            swatchBoxIncluded={swatchBoxIncluded}
            onToggleSwatchBox={() => setSwatchBoxIncluded((prev) => !prev)}
          />
        )}

        {route.page === 'joinery' && <JoineryPage key="joinery" />}

        {route.page === 'gallery' && <GalleryIndexPage key="gallery-index" />}

        {route.page === 'plate' && (
          <GalleryPlatePage
            key={`plate-${route.slug}`}
            slug={route.slug}
            onNotify={showToast}
          />
        )}

        {route.page === 'journal' && <JournalIndexPage key="journal-index" />}

        {route.page === 'article' && (
          <JournalArticlePage
            key={`article-${route.slug}`}
            slug={route.slug}
            onAddToQuote={handleAddToQuote}
            onNotify={showToast}
          />
        )}

        {route.page === 'piece' && (
          <PieceDetailPage
            key={`piece-${route.slug}`}
            slug={route.slug}
            selectedFinishes={selectedFinishes}
            onSelectFinish={handleSelectFinish}
            onAddToQuote={handleAddToQuote}
            onNotify={showToast}
          />
        )}
      </main>

      <Footer />

      <QuoteDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={quoteList}
        pieces={PIECES}
        swatchBoxIncluded={swatchBoxIncluded}
        onToggleSwatchBox={() => setSwatchBoxIncluded((prev) => !prev)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearQuote={() => setQuoteList([])}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-6 left-1/2 z-50 px-4 py-2.5 rounded-sm bg-light-primary text-light-on-primary border border-light-primary-container shadow-lg flex items-center gap-2 font-mono text-mono-sm whitespace-nowrap"
        >
          <CheckCircle2 className="w-4 h-4 text-light-secondary-container shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
