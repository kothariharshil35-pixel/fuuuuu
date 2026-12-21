import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journal';
import { buildArticleUrl, navigateTo } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal, TiltCard } from './MotionPrimitives';

export function JournalSection() {
  const featured = JOURNAL_ARTICLES[0];
  const rest = JOURNAL_ARTICLES.slice(1);

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16 lg:py-20 border-t border-light-outline-variant scroll-mt-16"
    >
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-mono-sm text-accent tracking-wide">
              Workshop Journal
            </span>
            <h2
              id="journal-heading"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface font-normal mt-1"
            >
              Essays on timber, cloth, and light.
            </h2>
          </div>
          <a
            href="/journal"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/journal');
            }}
            className="ink-underline inline-flex items-center gap-1.5 font-body text-label-lg font-semibold text-light-primary whitespace-nowrap shrink-0 w-fit"
          >
            <span>All Essays</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Lead Feature Story */}
        <ScrollReveal className="lg:col-span-7" variant="left">
          <a
            href={buildArticleUrl(featured.slug)}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(buildArticleUrl(featured.slug));
            }}
            className="block h-full group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
          >
            <TiltCard
              maxTilt={3.2}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col hover:border-light-primary"
            >
              <div className="aspect-[16/9] overflow-hidden bg-light-surface-container-low">
                <ResilientImage
                  src={featured.coverImg}
                  alt={featured.coverAlt}
                  fallbackLabel={featured.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant">
                    <span className="text-accent">{featured.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.date}</span>
                  </div>
                  <h3 className="font-headline text-headline-lg-mobile lg:text-[2.1rem] lg:leading-[2.35rem] text-light-on-surface font-normal group-hover:text-light-primary transition-colors text-balance">
                    {featured.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-4">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    By {featured.author}
                  </span>
                  <span className="inline-flex items-center gap-1 font-body text-label-sm font-semibold text-light-primary group-hover:translate-x-0.5 transition-transform">
                    <span>Read Essay</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </TiltCard>
          </a>
        </ScrollReveal>

        {/* Secondary Stories Column */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {rest.map((article, idx) => (
            <ScrollReveal key={article.slug} delayMs={90 + idx * 80} variant="right">
              <a
                href={buildArticleUrl(article.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(buildArticleUrl(article.slug));
                }}
                className="block group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
              >
                <TiltCard
                  maxTilt={3}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden grid grid-cols-12 hover:border-light-primary"
                >
                  <div className="col-span-5 aspect-[4/3] sm:aspect-auto sm:min-h-[146px] overflow-hidden bg-light-surface-container-low">
                    <ResilientImage
                      src={article.coverImg}
                      alt={article.coverAlt}
                      fallbackLabel={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                    />
                  </div>
                  <div className="col-span-7 p-4 flex flex-col justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 font-mono text-mono-sm text-light-on-surface-variant">
                        <span className="text-accent">{article.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-headline text-[1.35rem] leading-[1.55rem] text-light-on-surface font-normal group-hover:text-light-primary transition-colors text-balance">
                        {article.title}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between font-mono text-mono-sm text-light-on-surface-variant">
                      <span>{article.date}</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-light-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </TiltCard>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
