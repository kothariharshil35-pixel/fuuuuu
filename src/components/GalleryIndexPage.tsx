import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_PLATES } from '../data/gallery';
import { GalleryCategory } from '../types/catalogue';
import { buildGalleryUrl, navigateTo } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { MaskedHeadline, ScrollReveal, TiltCard } from './MotionPrimitives';

export function GalleryIndexPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | GalleryCategory>('all');
  const [filterKey, setFilterKey] = useState(0);

  useEffect(() => {
    document.title = 'Photography Archive — Alder & Loom';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const filtered = GALLERY_PLATES.filter(
    (p) => activeCategory === 'all' || p.category === activeCategory
  );

  const handleCategory = (cat: 'all' | GalleryCategory) => {
    setActiveCategory(cat);
    setFilterKey((k) => k + 1);
  };

  return (
    <div className="animate-page-enter pb-20">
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
            Gallery
          </span>
        </nav>
      </div>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-8">
        <div className="border-b border-light-outline-variant pb-10 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="animate-hero-1 font-mono text-mono-sm text-accent tracking-wide inline-block mb-3">
              Photography Archive · {GALLERY_PLATES.length} Plates
            </span>
            <MaskedHeadline
              as="h1"
              lines={['Every photograph,', 'indexed by plate.']}
              className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface font-normal"
            />
            <p className="animate-hero-2 font-body text-body-lg text-light-on-surface-variant mt-4 max-w-prose">
              Each studio image, showroom view, and workshop study lives at its own clean URL so
              you can share exact references with architects, clients, or our joinery desk.
            </p>
          </div>

          <div
            className="animate-hero-3 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter photography archive by category"
          >
            {GALLERY_CATEGORIES.map((option) => {
              const isSelected = activeCategory === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategory(option.value)}
                  className={`px-4 py-1.5 min-h-[36px] rounded-full font-body text-label-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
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

        <div
          key={filterKey}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {filtered.map((plate, idx) => (
            <ScrollReveal key={plate.slug} delayMs={Math.min(idx * 55, 320)} variant="scale">
              <a
                href={buildGalleryUrl(plate.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(buildGalleryUrl(plate.slug));
                }}
                className="block h-full group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
              >
                <TiltCard
                  maxTilt={3.5}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col hover:border-light-primary"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-light-surface-container-low relative">
                    <ResilientImage
                      src={plate.img}
                      alt={plate.alt}
                      fallbackLabel={plate.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded-sm bg-light-surface/92 border border-light-outline-variant font-mono text-mono-sm text-light-on-surface tabular-nums">
                      Plate {plate.plateNumber}
                    </span>
                  </div>
                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant">
                        <span className="text-accent">{plate.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{plate.setting}</span>
                      </div>
                      <h2 className="font-headline text-[1.5rem] leading-[1.75rem] text-light-on-surface font-normal group-hover:text-light-primary transition-colors mt-1">
                        {plate.title}
                      </h2>
                    </div>
                    <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2 font-mono text-mono-sm text-light-on-surface-variant">
                      <span className="truncate">/gallery/{plate.slug}</span>
                      <ArrowUpRight className="w-4 h-4 text-light-primary shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </TiltCard>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
