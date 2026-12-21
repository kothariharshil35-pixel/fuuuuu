import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Link2 } from 'lucide-react';
import { PIECES } from '../data/pieces';
import { JOURNAL_ARTICLES } from '../data/journal';
import { buildArticleUrl, buildGalleryUrl, buildPieceUrl, navigateTo } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import {
  Magnetic,
  MaskedHeadline,
  ParallaxFrame,
  ScrollReveal,
  TiltCard,
} from './MotionPrimitives';

interface PieceDetailPageProps {
  slug: string;
  selectedFinishes: Record<string, string>;
  onSelectFinish: (pieceId: string, finishName: string) => void;
  onAddToQuote: (pieceId: string, finishName: string) => void;
  onNotify: (message: string) => void;
}

export function PieceDetailPage({
  slug,
  selectedFinishes,
  onSelectFinish,
  onAddToQuote,
  onNotify,
}: PieceDetailPageProps) {
  const piece = PIECES.find((p) => p.slug === slug) ?? null;

  useEffect(() => {
    if (piece) {
      document.title = `${piece.name} (${piece.sku}) — Alder & Loom`;
    } else {
      document.title = 'Piece Not Found — Alder & Loom';
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [piece]);

  if (!piece) {
    return (
      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 py-24 text-center flex flex-col items-center gap-5 animate-page-enter">
        <span className="font-mono text-mono-sm text-accent">404</span>
        <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface font-normal">
          Piece not found
        </h1>
        <a
          href="/catalogue"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/catalogue');
          }}
          className="px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg font-semibold"
        >
          Back to Catalogue
        </a>
      </section>
    );
  }

  const activeFinish = selectedFinishes[piece.id] ?? piece.swatches[0].name;
  const relatedArticle = JOURNAL_ARTICLES.find((a) => a.slug === piece.relatedArticleSlug);
  const otherPieces = PIECES.filter((p) => p.id !== piece.id).slice(0, 3);
  const plateUrl = buildGalleryUrl(piece.imageSlug);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      onNotify(`Link copied: ${window.location.pathname}`);
    } catch {
      onNotify(`Share URL: ${window.location.pathname}`);
    }
  };

  return (
    <div className="animate-page-enter pb-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-6 flex flex-wrap items-center justify-between gap-4">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant"
        >
          <a
            href="/catalogue"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/catalogue');
            }}
            className="hover:text-light-primary transition-colors inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Catalogue</span>
          </a>
          <span aria-hidden="true">/</span>
          <span>{piece.category}</span>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface" aria-current="page">
            {piece.name}
          </span>
        </nav>

        <button
          type="button"
          onClick={handleCopyUrl}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-sm hover:border-light-primary transition-colors cursor-pointer"
        >
          <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Copy URL</span>
        </button>
      </div>

      {/* Main Split Specification Layout */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <a
                href={plateUrl}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(plateUrl);
                }}
                aria-label={`Open full plate view for ${piece.name}`}
                className="block animate-curtain rounded-sm border border-light-outline-variant overflow-hidden bg-light-surface-container-low hover:border-light-primary transition-colors"
              >
                <ParallaxFrame intensity={24} className="aspect-[4/3]">
                  <ResilientImage
                    src={piece.img}
                    alt={piece.alt}
                    fallbackLabel={piece.name}
                    className="animate-curtain-img w-full h-full object-cover"
                  />
                </ParallaxFrame>
              </a>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-mono-sm text-light-on-surface-variant">
                <span>{piece.originNote}</span>
                <a
                  href={plateUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(plateUrl);
                  }}
                  className="text-accent hover:text-light-primary transition-colors inline-flex items-center gap-1"
                >
                  <span>/gallery/{piece.imageSlug}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <ScrollReveal>
              <div className="flex flex-col gap-4 max-w-prose">
                {piece.story.map((paragraph, i) => (
                  <p
                    key={i}
                    className="font-body text-[1.03rem] leading-[1.8rem] text-light-on-surface/90 text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-6">
            <div>
              <div className="animate-hero-1 flex items-center gap-2 font-mono text-mono-sm text-accent mb-2">
                <span>{piece.sku}</span>
                <span aria-hidden="true">·</span>
                <span>{piece.category}</span>
              </div>
              <MaskedHeadline
                as="h1"
                lines={[piece.name]}
                className="font-headline text-display-lg-mobile lg:text-[3.2rem] lg:leading-[3.45rem] text-light-on-surface font-normal"
              />
              <p className="animate-hero-2 font-body text-body-lg text-light-on-surface-variant mt-3">
                {piece.desc}
              </p>
            </div>

            <div className="animate-hero-3 flex flex-col gap-2.5 pt-2 border-t border-light-outline-variant">
              <span className="font-body text-label-sm font-semibold text-light-on-surface">
                Finish Selection:{' '}
                <span className="font-normal text-light-on-surface-variant">{activeFinish}</span>
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {piece.swatches.map((swatch) => {
                  const isSelected = activeFinish === swatch.name;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSelectFinish(piece.id, swatch.name)}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-sm border font-mono text-mono-sm transition-all cursor-pointer ${
                        isSelected
                          ? 'border-light-primary bg-light-surface-container-low text-light-on-surface'
                          : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-outline'
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-xs border border-light-outline-variant ${swatch.colorClass}`}
                        aria-hidden="true"
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <dl className="animate-hero-3 border-y border-light-outline-variant divide-y divide-light-outline-variant/60 font-mono text-mono-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Dimensions</dt>
                <dd className="tabular-nums text-light-on-surface">{piece.dims}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Materials</dt>
                <dd className="text-light-on-surface text-right">{piece.materialLabel}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Joinery</dt>
                <dd className="text-light-on-surface text-right">{piece.joineryNote}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Origin</dt>
                <dd className="text-light-on-surface text-right">{piece.originNote}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Workshop Lead Time</dt>
                <dd className="tabular-nums text-accent">{piece.lead}</dd>
              </div>
            </dl>

            <Magnetic className="w-full" strength={0.12}>
              <button
                type="button"
                onClick={() => onAddToQuote(piece.id, activeFinish)}
                className="btn-sheen w-full py-3.5 min-h-[48px] rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Add to Workshop Quote List
              </button>
            </Magnetic>

            {relatedArticle && (
              <a
                href={buildArticleUrl(relatedArticle.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(buildArticleUrl(relatedArticle.slug));
                }}
                className="group p-4 rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:border-light-primary transition-colors flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <span className="font-mono text-mono-sm text-accent">Related Journal Essay</span>
                  <div className="font-headline text-[1.35rem] leading-tight text-light-on-surface group-hover:text-light-primary transition-colors truncate">
                    {relatedArticle.title}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-light-primary shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Other Collection Pieces */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 mt-20 pt-14 border-t border-light-outline-variant">
        <ScrollReveal>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface font-normal mb-8">
            More from the collection
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherPieces.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 70} variant="scale">
              <a
                href={buildPieceUrl(item.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(buildPieceUrl(item.slug));
                }}
                className="block group"
              >
                <TiltCard
                  maxTilt={3.5}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden hover:border-light-primary"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-light-surface-container-low">
                    <ResilientImage
                      src={item.img}
                      alt={item.alt}
                      fallbackLabel={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="p-4 flex items-baseline justify-between gap-2">
                    <span className="font-body text-title-md font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                      {item.name}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {item.lead}
                    </span>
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
