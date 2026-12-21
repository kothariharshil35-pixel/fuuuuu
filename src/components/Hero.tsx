import { ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/pieces';
import { buildGalleryUrl, buildPieceUrl, navigateTo } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { Magnetic, MaskedHeadline, ParallaxFrame } from './MotionPrimitives';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  const showroomPlateUrl = buildGalleryUrl(HERO_IMAGE.slug);

  return (
    <>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant animate-hero-1"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="hover:text-light-primary transition-colors duration-150"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/catalogue"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/catalogue');
            }}
            className="hover:text-light-primary transition-colors duration-150"
          >
            Catalogue
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface" aria-current="page">
            Made-to-Order Collection
          </span>
        </nav>
      </div>

      <section
        aria-labelledby="hero-heading"
        className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-6 pb-8 lg:pb-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-light-outline-variant pb-8 lg:pb-12">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="animate-hero-1 font-mono text-mono-sm text-accent tracking-wide">
              2026 Workshop Edition · 6 Signature Pieces
            </span>

            <MaskedHeadline
              id="hero-heading"
              as="h1"
              lines={['Heirloom timber,', 'built to your room.']}
              className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface font-normal"
            />

            <p className="animate-hero-2 font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Every Alder &amp; Loom piece is milled from FSC-certified American walnut, white oak,
              and Belgian linen. Browse dimensions, compare finishes, and build an itemized quote
              request for our joiners.
            </p>

            <div className="animate-hero-3 flex flex-wrap items-center gap-4 pt-1">
              <Magnetic strength={0.2}>
                <a
                  href="/catalogue"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/catalogue');
                  }}
                  className="btn-sheen inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Explore Catalogue
                </a>
              </Magnetic>
              <Magnetic strength={0.16}>
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                >
                  Request Custom Quote
                </button>
              </Magnetic>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-sm border border-light-outline-variant bg-light-surface-container-low overflow-hidden group hover:border-light-primary transition-colors duration-300">
              <a
                href={showroomPlateUrl}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(showroomPlateUrl);
                }}
                aria-label="Open showroom photograph plate"
                className="block animate-curtain overflow-hidden focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-light-primary"
              >
                <ParallaxFrame intensity={26} className="aspect-[16/9]">
                  <ResilientImage
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    fallbackLabel="Alder & Loom Showroom"
                    className="animate-curtain-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </ParallaxFrame>
              </a>
              <div className="p-4 bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
                <a
                  href={buildPieceUrl('soren-dining-table')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(buildPieceUrl('soren-dining-table'));
                  }}
                  className="flex flex-wrap items-center gap-2 hover:text-light-primary transition-colors"
                >
                  <span className="font-body text-label-lg font-semibold text-light-on-surface hover:text-light-primary transition-colors">
                    {HERO_IMAGE.featuredLabel}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    · {HERO_IMAGE.featuredDims}
                  </span>
                </a>
                <a
                  href={showroomPlateUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(showroomPlateUrl);
                  }}
                  className="inline-flex items-center gap-1 font-mono text-mono-sm text-accent hover:text-light-primary transition-colors"
                >
                  <span>View Plate 01</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
