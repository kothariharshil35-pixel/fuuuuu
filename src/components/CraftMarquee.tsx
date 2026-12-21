import { MARQUEE_ITEMS } from '../data/pieces';

const SECONDARY_ITEMS = [
  'PORTLAND & COPENHAGEN STUDIOS',
  'HAND-RUBBED LINSEED OIL',
  'SINGLE-LOG BOOK MATCHING',
  'WHITE-GLOVE DELIVERY',
  '540 GSM BELGIAN FLAX',
];

export function CraftMarquee() {
  return (
    <section
      aria-label="Workshop Specifications"
      className="border-y border-light-outline-variant bg-light-surface-container-low overflow-hidden select-none"
    >
      <div className="py-3 marquee-track font-mono text-mono-sm text-light-on-surface-variant">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex items-center gap-8 px-6 shrink-0"
            aria-hidden={dup === 1 ? 'true' : undefined}
          >
            {MARQUEE_ITEMS.map((item) => (
              <span key={`${dup}-${item}`} className="flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span aria-hidden="true">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="border-t border-light-outline-variant/60 py-2 bg-light-surface marquee-track-reverse font-headline italic text-[1.05rem] tracking-wide text-light-primary/80">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex items-center gap-10 px-6 shrink-0"
            aria-hidden={dup === 1 ? 'true' : undefined}
          >
            {SECONDARY_ITEMS.map((item) => (
              <span key={`${dup}-${item}`} className="flex items-center gap-10 whitespace-nowrap">
                <span>{item}</span>
                <span aria-hidden="true" className="text-accent">
                  —
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
