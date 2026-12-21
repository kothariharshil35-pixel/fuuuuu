import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { buildArticleUrl, buildGalleryUrl, navigateTo } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { MaskedHeadline, ParallaxFrame, ScrollReveal, TiltCard } from './MotionPrimitives';

export function JoineryPage() {
  useEffect(() => {
    document.title = 'Joinery & Workshop — Alder & Loom';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const standards = [
    {
      number: '01',
      title: 'Wedged Mortise & Tenon',
      spec: '1.5° undercut shoulder',
      copy: 'Twin contrasting oak wedges expand each tenon inside its mortise, creating a mechanical dovetail that resists decades of seasonal movement.',
    },
    {
      number: '02',
      title: 'Single-Log Book Matching',
      spec: 'Sequential boules',
      copy: 'Consecutive planks from a single tree flow uninterrupted across dining tops and sliding tambour credenzas.',
    },
    {
      number: '03',
      title: 'Zero-VOC Oil Finishing',
      spec: 'Cold-pressed linseed',
      copy: 'Three hand-rubbed coats seal the open pores while keeping the surface tactile, matte, and easy to renew decades later.',
    },
    {
      number: '04',
      title: 'Custom Room Sizing',
      spec: '6–8 week lead time',
      copy: 'Dining lengths, credenza cable drops, and linen seat depths are adjusted on shop drawings prior to your first timber cut.',
    },
  ];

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
            Joinery
          </span>
        </nav>
      </div>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-light-outline-variant">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="animate-hero-1 font-mono text-mono-sm text-accent tracking-wide">
              Portland &amp; Copenhagen · /joinery
            </span>
            <MaskedHeadline
              as="h1"
              lines={['Structure kept', 'in plain sight.']}
              className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface font-normal"
            />
            <p className="animate-hero-2 font-body text-body-lg text-light-on-surface-variant">
              We refuse hidden knock-down bolts and stamped brackets. Every joint is cut, dry-fitted,
              and hand-planed so each piece remains solid, repairable, and unmistakably timber.
            </p>
            <div className="animate-hero-3 flex flex-wrap items-center gap-4 pt-2">
              <a
                href={buildArticleUrl('mortise-and-tenon-joinery')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(buildArticleUrl('mortise-and-tenon-joinery'));
                }}
                className="btn-sheen px-5 py-3 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg font-semibold hover:bg-light-primary-container transition-colors inline-flex items-center gap-1.5"
              >
                <span>Read Joinery Essay</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={buildGalleryUrl('wedged-mortise-tenon-joinery')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(buildGalleryUrl('wedged-mortise-tenon-joinery'));
                }}
                className="ink-underline font-body text-label-lg font-semibold text-light-primary"
              >
                Open Workshop Plate
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <a
              href={buildGalleryUrl('wedged-mortise-tenon-joinery')}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(buildGalleryUrl('wedged-mortise-tenon-joinery'));
              }}
              className="block rounded-sm border border-light-outline-variant overflow-hidden bg-light-surface-container-low animate-curtain"
            >
              <ParallaxFrame intensity={28} className="aspect-[16/10]">
                <ResilientImage
                  src="/images/wedged-mortise-tenon-joinery.jpg"
                  alt="Traditional wedged mortise-and-tenon joinery on workbench"
                  fallbackLabel="Wedged Mortise & Tenon Joinery"
                  className="animate-curtain-img w-full h-full object-cover"
                />
              </ParallaxFrame>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
          {standards.map((item, idx) => (
            <ScrollReveal key={item.number} delayMs={idx * 70} variant="scale">
              <TiltCard
                maxTilt={3}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 flex flex-col gap-3 hover:border-light-primary"
              >
                <div className="flex items-center justify-between font-mono text-mono-sm">
                  <span className="text-accent">{item.number}.</span>
                  <span className="text-light-on-surface-variant">{item.spec}</span>
                </div>
                <h2 className="font-headline text-[1.75rem] leading-tight text-light-on-surface font-normal">
                  {item.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.copy}</p>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
