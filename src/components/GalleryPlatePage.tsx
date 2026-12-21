import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Link2 } from 'lucide-react';
import { GALLERY_PLATES } from '../data/gallery';
import { PIECES } from '../data/pieces';
import { JOURNAL_ARTICLES } from '../data/journal';
import {
  buildArticleUrl,
  buildGalleryUrl,
  buildPieceUrl,
  navigateTo,
} from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { MaskedHeadline, ParallaxFrame } from './MotionPrimitives';

interface GalleryPlatePageProps {
  slug: string;
  onNotify: (message: string) => void;
}

export function GalleryPlatePage({ slug, onNotify }: GalleryPlatePageProps) {
  const index = GALLERY_PLATES.findIndex((p) => p.slug === slug);
  const plate = index >= 0 ? GALLERY_PLATES[index] : null;

  const prevPlate =
    plate && GALLERY_PLATES[(index - 1 + GALLERY_PLATES.length) % GALLERY_PLATES.length];
  const nextPlate = plate && GALLERY_PLATES[(index + 1) % GALLERY_PLATES.length];

  useEffect(() => {
    if (plate) {
      document.title = `Plate ${plate.plateNumber}: ${plate.title} — Alder & Loom Gallery`;
    } else {
      document.title = 'Plate Not Found — Alder & Loom';
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [plate]);

  useEffect(() => {
    if (!prevPlate || !nextPlate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') navigateTo(buildGalleryUrl(prevPlate.slug));
      if (e.key === 'ArrowRight') navigateTo(buildGalleryUrl(nextPlate.slug));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prevPlate, nextPlate]);

  if (!plate || !prevPlate || !nextPlate) {
    return (
      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 py-24 text-center flex flex-col items-center gap-5 animate-page-enter">
        <span className="font-mono text-mono-sm text-accent">404</span>
        <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface font-normal">
          Plate not found
        </h1>
        <a
          href="/gallery"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/gallery');
          }}
          className="px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg font-semibold"
        >
          Browse Photography Archive
        </a>
      </section>
    );
  }

  const relatedPiece = plate.pieceSlug ? PIECES.find((p) => p.slug === plate.pieceSlug) : null;
  const relatedArticle = plate.articleSlug
    ? JOURNAL_ARTICLES.find((a) => a.slug === plate.articleSlug)
    : null;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      onNotify(`Picture URL copied: /gallery/${plate.slug}`);
    } catch {
      onNotify(`Picture URL: /gallery/${plate.slug}`);
    }
  };

  return (
    <div className="animate-page-enter pb-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-6 flex flex-wrap items-center justify-between gap-4">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="hover:text-light-primary transition-colors"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/gallery"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/gallery');
            }}
            className="hover:text-light-primary transition-colors"
          >
            Gallery
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface tabular-nums" aria-current="page">
            Plate {plate.plateNumber}
          </span>
        </nav>

        <button
          type="button"
          onClick={handleCopyUrl}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-sm hover:border-light-primary transition-colors cursor-pointer"
        >
          <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Copy Picture URL</span>
        </button>
      </div>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8">
            <div className="animate-curtain rounded-sm border border-light-outline-variant overflow-hidden bg-light-surface-container-low">
              <ParallaxFrame intensity={22} className="aspect-[16/10]">
                <ResilientImage
                  src={plate.img}
                  alt={plate.alt}
                  fallbackLabel={plate.title}
                  className="animate-curtain-img w-full h-full object-cover"
                />
              </ParallaxFrame>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-mono-sm text-light-on-surface-variant">
              <span>Plate {plate.plateNumber} of {String(GALLERY_PLATES.length).padStart(2, '0')} · {plate.setting}</span>
              <span>Use ← / → arrow keys to browse plates</span>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-6">
            <div>
              <span className="animate-hero-1 font-mono text-mono-sm text-accent tracking-wide inline-block mb-2">
                Plate {plate.plateNumber} · {plate.category}
              </span>
              <MaskedHeadline
                as="h1"
                lines={[plate.title]}
                className="font-headline text-display-lg-mobile lg:text-[2.9rem] lg:leading-[3.1rem] text-light-on-surface font-normal"
              />
              <p className="animate-hero-2 font-body text-body-lg text-light-on-surface-variant mt-3">
                {plate.caption}
              </p>
            </div>

            <dl className="animate-hero-3 border-y border-light-outline-variant divide-y divide-light-outline-variant/60 font-mono text-mono-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Subject</dt>
                <dd className="text-light-on-surface text-right">{plate.subject}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Setting</dt>
                <dd className="text-light-on-surface text-right">{plate.setting}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Lighting</dt>
                <dd className="text-light-on-surface text-right">{plate.lighting}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Materials</dt>
                <dd className="text-light-on-surface text-right">{plate.materials}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Custom URL</dt>
                <dd className="text-accent text-right break-all">/gallery/{plate.slug}</dd>
              </div>
            </dl>

            <div className="animate-hero-3 flex flex-col gap-3">
              {relatedPiece && (
                <a
                  href={buildPieceUrl(relatedPiece.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(buildPieceUrl(relatedPiece.slug));
                  }}
                  className="btn-sheen w-full px-4 py-3 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg font-semibold hover:bg-light-primary-container transition-colors flex items-center justify-between"
                >
                  <span>View {relatedPiece.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}

              {relatedArticle && (
                <a
                  href={buildArticleUrl(relatedArticle.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(buildArticleUrl(relatedArticle.slug));
                  }}
                  className="w-full px-4 py-3 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg font-semibold hover:border-light-primary transition-colors flex items-center justify-between gap-2"
                >
                  <span className="truncate">Read: {relatedArticle.title}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              )}
            </div>
          </aside>
        </div>

        {/* Previous / Next Plate Navigation */}
        <nav
          aria-label="Adjacent plates"
          className="mt-16 pt-10 border-t border-light-outline-variant grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <a
            href={buildGalleryUrl(prevPlate.slug)}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(buildGalleryUrl(prevPlate.slug));
            }}
            className="group p-5 rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:border-light-primary transition-colors flex items-center gap-4"
          >
            <div className="w-20 h-16 rounded-xs overflow-hidden bg-light-surface-container shrink-0">
              <ResilientImage
                src={prevPlate.img}
                alt={prevPlate.alt}
                fallbackLabel={prevPlate.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-light-on-surface-variant">
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                <span>Plate {prevPlate.plateNumber}</span>
              </span>
              <div className="font-headline text-[1.4rem] leading-tight text-light-on-surface group-hover:text-light-primary truncate">
                {prevPlate.title}
              </div>
            </div>
          </a>

          <a
            href={buildGalleryUrl(nextPlate.slug)}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(buildGalleryUrl(nextPlate.slug));
            }}
            className="group p-5 rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:border-light-primary transition-colors flex items-center justify-end gap-4 text-right"
          >
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-light-on-surface-variant">
                <span>Plate {nextPlate.plateNumber}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="font-headline text-[1.4rem] leading-tight text-light-on-surface group-hover:text-light-primary truncate">
                {nextPlate.title}
              </div>
            </div>
            <div className="w-20 h-16 rounded-xs overflow-hidden bg-light-surface-container shrink-0">
              <ResilientImage
                src={nextPlate.img}
                alt={nextPlate.alt}
                fallbackLabel={nextPlate.title}
                className="w-full h-full object-cover"
              />
            </div>
          </a>
        </nav>
      </section>
    </div>
  );
}
