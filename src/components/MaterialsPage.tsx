import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { buildArticleUrl, buildGalleryUrl, navigateTo } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { MaskedHeadline, ScrollReveal, TiltCard } from './MotionPrimitives';

interface MaterialsPageProps {
  swatchBoxIncluded: boolean;
  onToggleSwatchBox: () => void;
}

const MATERIAL_STUDIES = [
  {
    name: 'Solid American Walnut',
    spec: 'FSC-Certified · Kiln-dried to 7%',
    origin: 'Appalachian single-log boules',
    img: '/images/kiln-dried-walnut-slabs.jpg',
    plateSlug: 'kiln-dried-walnut-slabs',
    articleSlug: 'selecting-single-log-walnut',
    desc: 'Consecutive heartwood planks matched from one trunk so warm olive and espresso undertones age evenly under hand-rubbed linseed oil.',
  },
  {
    name: 'Unbleached Belgian Flax Linen',
    spec: '540 gsm · 48,000 Martindale rubs',
    origin: 'Woven along the Lys river, West Flanders',
    img: '/images/unbleached-belgian-flax-linen.jpg',
    plateSlug: 'unbleached-belgian-flax-linen',
    articleSlug: 'unbleached-belgian-linen',
    desc: 'Left free of optical brighteners and synthetic stain coatings so natural harvest slubs catch raking daylight and soften with every season.',
  },
];

export function MaterialsPage({ swatchBoxIncluded, onToggleSwatchBox }: MaterialsPageProps) {
  useEffect(() => {
    document.title = 'Timber & Linen — Alder & Loom';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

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
            Timber &amp; Linen
          </span>
        </nav>
      </div>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-8">
        <div className="border-b border-light-outline-variant pb-10 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="animate-hero-1 font-mono text-mono-sm text-accent tracking-wide inline-block mb-3">
              Material Library · /materials
            </span>
            <MaskedHeadline
              as="h1"
              lines={['Raw timber,', 'honest cloth.']}
              className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface font-normal"
            />
            <p className="animate-hero-2 font-body text-body-lg text-light-on-surface-variant mt-4 max-w-prose">
              We specify a disciplined palette of solid domestic hardwoods, unbleached European
              flax, honed Roman travertine, and unlacquered brass—all finished to develop patina
              rather than peel or yellow.
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleSwatchBox}
            className="btn-sheen inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg font-semibold hover:bg-light-primary-container transition-colors cursor-pointer shrink-0"
          >
            {swatchBoxIncluded ? (
              <>
                <Check className="w-4 h-4" />
                <span>Swatch Box Added to Quote</span>
              </>
            ) : (
              <span>Add Sample Swatch Box to Quote</span>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {MATERIAL_STUDIES.map((mat, idx) => (
            <ScrollReveal key={mat.name} delayMs={idx * 90} variant="scale">
              <TiltCard
                maxTilt={3.2}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col hover:border-light-primary"
              >
                <a
                  href={buildGalleryUrl(mat.plateSlug)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(buildGalleryUrl(mat.plateSlug));
                  }}
                  className="block aspect-[16/10] overflow-hidden bg-light-surface-container-low group"
                >
                  <ResilientImage
                    src={mat.img}
                    alt={mat.name}
                    fallbackLabel={mat.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </a>
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-mono-sm text-accent">{mat.spec}</span>
                    <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface font-normal">
                      {mat.name}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">{mat.desc}</p>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant pt-1">
                      Origin: {mat.origin}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={buildArticleUrl(mat.articleSlug)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(buildArticleUrl(mat.articleSlug));
                      }}
                      className="ink-underline font-body text-label-sm font-semibold text-light-primary inline-flex items-center gap-1"
                    >
                      <span>Read Material Essay</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={buildGalleryUrl(mat.plateSlug)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(buildGalleryUrl(mat.plateSlug));
                      }}
                      className="font-mono text-mono-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
                    >
                      View Plate →
                    </a>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
