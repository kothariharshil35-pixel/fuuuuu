import { ArrowRight, Check } from 'lucide-react';
import { ScrollReveal, TiltCard } from './MotionPrimitives';

interface CraftSectionProps {
  swatchBoxIncluded: boolean;
  onToggleSwatchBox: () => void;
}

export function CraftSection({ swatchBoxIncluded, onToggleSwatchBox }: CraftSectionProps) {
  return (
    <section
      id="materials"
      aria-labelledby="craft-heading"
      className="border-t border-light-outline-variant bg-light-surface-container-low py-16 scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <ScrollReveal className="md:col-span-1 flex flex-col gap-2" variant="left">
            <span className="font-mono text-mono-sm text-accent tracking-wide">
              Workshop Standards
            </span>
            <h2
              id="craft-heading"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface font-normal text-balance"
            >
              Built for decades, quoted to spec.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Every quote includes timber grain selection, custom sizing adjustments, and
              white-glove residential delivery.
            </p>
          </ScrollReveal>

          <div
            id="workshop"
            className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 scroll-mt-20"
          >
            <ScrollReveal delayMs={80} variant="scale">
              <TiltCard
                maxTilt={3}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-5 flex flex-col justify-between gap-4 hover:border-light-primary"
              >
                <div className="flex flex-col gap-2">
                  <header>
                    <h3 className="font-body text-title-md text-light-on-surface font-semibold">
                      Kiln-Dried Hardwoods
                    </h3>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      6–8% Moisture Content
                    </p>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Planks are color-matched from single logs so dining tops age evenly across
                    seasons.
                  </p>
                </div>
                <p className="font-mono text-mono-sm text-light-on-surface-variant pt-3 border-t border-light-outline-variant/60">
                  Hand-planed · Matte linseed finish
                </p>
              </TiltCard>
            </ScrollReveal>

            <ScrollReveal delayMs={160} variant="scale">
              <TiltCard
                maxTilt={3}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-5 flex flex-col justify-between gap-4 hover:border-light-primary"
              >
                <div className="flex flex-col gap-2">
                  <header>
                    <h3 className="font-body text-title-md text-light-on-surface font-semibold">
                      Sample Swatch Box
                    </h3>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      Ships in 48 Hours
                    </p>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Request oiled walnut, fumed oak, and Belgian linen swatches alongside your
                    quote.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onToggleSwatchBox}
                  className="inline-flex items-center gap-1.5 font-body text-label-sm font-semibold text-accent hover:text-light-primary transition-colors pt-3 border-t border-light-outline-variant/60 w-fit cursor-pointer"
                >
                  {swatchBoxIncluded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Swatch box added to quote</span>
                    </>
                  ) : (
                    <>
                      <span>Include with quote inquiry</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </TiltCard>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
