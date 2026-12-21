import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Link2 } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journal';
import { PIECES } from '../data/pieces';
import { buildArticleUrl, buildGalleryUrl, buildPieceUrl, navigateTo } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import {
  MaskedHeadline,
  ParallaxFrame,
  ScrollReveal,
  TiltCard,
} from './MotionPrimitives';

interface JournalArticlePageProps {
  slug: string;
  onAddToQuote: (pieceId: string, finishName: string) => void;
  onNotify: (message: string) => void;
}

export function JournalArticlePage({
  slug,
  onAddToQuote,
  onNotify,
}: JournalArticlePageProps) {
  const index = JOURNAL_ARTICLES.findIndex((a) => a.slug === slug);
  const article = index >= 0 ? JOURNAL_ARTICLES[index] : null;

  useEffect(() => {
    if (article) {
      document.title = `${article.title} — Alder & Loom Journal`;
    } else {
      document.title = 'Essay Not Found — Alder & Loom';
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [article]);

  if (!article) {
    return (
      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 py-24 text-center flex flex-col items-center gap-5 animate-page-enter">
        <span className="font-mono text-mono-sm text-accent">404</span>
        <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface font-normal">
          Essay not found
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-md">
          The journal link you followed may have moved or been renamed.
        </p>
        <a
          href="/journal"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/journal');
          }}
          className="px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg font-semibold hover:bg-light-primary-container transition-colors"
        >
          Return to Journal
        </a>
      </section>
    );
  }

  const prevArticle = JOURNAL_ARTICLES[(index - 1 + JOURNAL_ARTICLES.length) % JOURNAL_ARTICLES.length];
  const nextArticle = JOURNAL_ARTICLES[(index + 1) % JOURNAL_ARTICLES.length];
  const relatedPieces = article.relatedPieceIds
    .map((id) => PIECES.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const coverPlateUrl = buildGalleryUrl(article.coverSlug);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      onNotify(`Link copied: ${window.location.pathname}`);
    } catch {
      onNotify(`Share URL: ${window.location.pathname}`);
    }
  };

  return (
    <article className="animate-page-enter pb-20">
      {/* Breadcrumb Bar */}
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
            href="/journal"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/journal');
            }}
            className="hover:text-light-primary transition-colors"
          >
            Journal
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface truncate max-w-[260px]" aria-current="page">
            {article.title}
          </span>
        </nav>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-sm hover:border-light-primary transition-colors cursor-pointer"
        >
          <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Copy URL</span>
        </button>
      </div>

      {/* Article Header */}
      <header className="max-w-[920px] mx-auto px-6 lg:px-8 pt-10 pb-8 text-center flex flex-col items-center gap-4">
        <div className="animate-hero-1 flex flex-wrap items-center justify-center gap-2 font-mono text-mono-sm text-light-on-surface-variant">
          <span className="text-accent">{article.topic}</span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <MaskedHeadline
          as="h1"
          lines={[article.title]}
          className="font-headline text-display-lg-mobile lg:text-[4rem] lg:leading-[4.2rem] text-light-on-surface font-normal text-balance"
        />

        <p className="animate-hero-2 font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          {article.subtitle}
        </p>

        <div className="animate-hero-3 font-mono text-mono-sm text-light-on-surface-variant pt-2">
          By <span className="text-light-on-surface">{article.author}</span> · {article.authorRole}
        </div>
      </header>

      {/* Curtain-Reveal Parallax Cover Photograph */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 mb-14">
        <a
          href={coverPlateUrl}
          onClick={(e) => {
            e.preventDefault();
            navigateTo(coverPlateUrl);
          }}
          aria-label={`Open full plate view for ${article.title}`}
          className="block animate-curtain rounded-sm border border-light-outline-variant overflow-hidden bg-light-surface-container-low hover:border-light-primary transition-colors"
        >
          <ParallaxFrame intensity={34} className="aspect-[16/9]">
            <ResilientImage
              src={article.coverImg}
              alt={article.coverAlt}
              fallbackLabel={article.title}
              className="animate-curtain-img w-full h-full object-cover"
            />
          </ParallaxFrame>
        </a>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-mono-sm text-light-on-surface-variant">
          <span className="truncate max-w-xl">{article.coverAlt}</span>
          <a
            href={coverPlateUrl}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(coverPlateUrl);
            }}
            className="text-accent hover:text-light-primary transition-colors inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>/gallery/{article.coverSlug}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Editorial Body */}
      <div className="max-w-[720px] mx-auto px-6 lg:px-8 flex flex-col gap-7">
        {article.body.map((block, idx) => {
          if (block.type === 'heading') {
            return (
              <ScrollReveal key={idx} delayMs={40}>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface font-normal pt-3 text-balance">
                  {block.text}
                </h2>
              </ScrollReveal>
            );
          }

          if (block.type === 'quote') {
            return (
              <ScrollReveal key={idx} delayMs={60} variant="scale">
                <blockquote className="my-4 px-6 py-7 border-y border-light-outline-variant bg-light-surface-container-low/70 text-center flex flex-col gap-3">
                  <p className="font-headline italic text-[1.85rem] leading-[2.25rem] text-light-primary text-balance">
                    &ldquo;{block.text}&rdquo;
                  </p>
                  <footer className="font-mono text-mono-sm text-light-on-surface-variant">
                    {block.attribution}
                  </footer>
                </blockquote>
              </ScrollReveal>
            );
          }

          if (block.type === 'specList') {
            return (
              <ScrollReveal key={idx} delayMs={60}>
                <div className="my-2 border border-light-outline-variant rounded-sm bg-light-surface-container-lowest p-6">
                  <h3 className="font-body text-title-md font-semibold text-light-on-surface mb-4">
                    {block.title}
                  </h3>
                  <dl className="flex flex-col divide-y divide-light-outline-variant/60">
                    {block.items.map((item) => (
                      <div
                        key={item.label}
                        className="py-2.5 flex flex-wrap items-baseline justify-between gap-2 font-mono text-mono-sm"
                      >
                        <dt className="text-light-on-surface-variant">{item.label}</dt>
                        <dd className="text-light-on-surface tabular-nums font-medium">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </ScrollReveal>
            );
          }

          return (
            <ScrollReveal key={idx} delayMs={30}>
              <p className="font-body text-[1.0625rem] leading-[1.85rem] text-light-on-surface/90 text-pretty">
                {block.text}
              </p>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Featured Pieces from this Essay */}
      {relatedPieces.length > 0 && (
        <section className="max-w-[1280px] mx-auto px-6 lg:px-8 mt-20 pt-14 border-t border-light-outline-variant">
          <ScrollReveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-mono-sm text-accent">Referenced Works</span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface font-normal mt-1">
                  Pieces featured in this essay
                </h2>
              </div>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/');
                }}
                className="ink-underline font-body text-label-lg font-semibold text-light-primary inline-flex items-center gap-1"
              >
                <span>Full Catalogue</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPieces.map((piece, idx) => (
              <ScrollReveal key={piece.id} delayMs={idx * 70} variant="scale">
                <TiltCard
                  maxTilt={4}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col h-full hover:border-light-primary"
                >
                  <a
                    href={buildPieceUrl(piece.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(buildPieceUrl(piece.slug));
                    }}
                    className="block aspect-[4/3] overflow-hidden bg-light-surface-container-low group"
                  >
                    <ResilientImage
                      src={piece.img}
                      alt={piece.alt}
                      fallbackLabel={piece.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </a>
                  <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <a
                          href={buildPieceUrl(piece.slug)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo(buildPieceUrl(piece.slug));
                          }}
                          className="font-body text-title-md font-semibold text-light-on-surface hover:text-light-primary transition-colors"
                        >
                          {piece.name}
                        </a>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          {piece.lead}
                        </span>
                      </div>
                      <p className="font-mono text-mono-sm text-light-on-surface-variant mt-1">
                        {piece.dims} · {piece.materialLabel}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToQuote(piece.id, piece.swatches[0].name)}
                        className="btn-sheen px-3.5 py-2 rounded-sm bg-light-primary text-light-on-primary font-body text-label-sm font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
                      >
                        Add to Quote
                      </button>
                      <a
                        href={buildPieceUrl(piece.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(buildPieceUrl(piece.slug));
                        }}
                        className="font-body text-label-sm font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors"
                      >
                        View Piece
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Essay Navigation */}
      <nav
        aria-label="Adjacent essays"
        className="max-w-[1280px] mx-auto px-6 lg:px-8 mt-16 pt-10 border-t border-light-outline-variant grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <a
          href={buildArticleUrl(prevArticle.slug)}
          onClick={(e) => {
            e.preventDefault();
            navigateTo(buildArticleUrl(prevArticle.slug));
          }}
          className="group p-6 rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:border-light-primary transition-colors flex flex-col gap-2"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-light-on-surface-variant">
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Previous Essay</span>
          </span>
          <span className="font-headline text-[1.6rem] leading-tight text-light-on-surface group-hover:text-light-primary transition-colors">
            {prevArticle.title}
          </span>
        </a>

        <a
          href={buildArticleUrl(nextArticle.slug)}
          onClick={(e) => {
            e.preventDefault();
            navigateTo(buildArticleUrl(nextArticle.slug));
          }}
          className="group p-6 rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:border-light-primary transition-colors flex flex-col md:items-end md:text-right gap-2"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-light-on-surface-variant">
            <span>Next Essay</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </span>
          <span className="font-headline text-[1.6rem] leading-tight text-light-on-surface group-hover:text-light-primary transition-colors">
            {nextArticle.title}
          </span>
        </a>
      </nav>
    </article>
  );
}
