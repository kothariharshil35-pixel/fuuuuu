import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { JOURNAL_ARTICLES, JOURNAL_TOPICS } from '../data/journal';
import { JournalTopic } from '../types/catalogue';
import { buildArticleUrl, navigateTo } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { MaskedHeadline, ScrollReveal, TiltCard } from './MotionPrimitives';

export function JournalIndexPage() {
  const [activeTopic, setActiveTopic] = useState<'all' | JournalTopic>('all');
  const [filterKey, setFilterKey] = useState(0);

  useEffect(() => {
    document.title = 'Workshop Journal — Alder & Loom';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const filtered = JOURNAL_ARTICLES.filter(
    (a) => activeTopic === 'all' || a.topic === activeTopic
  );

  const handleTopic = (topic: 'all' | JournalTopic) => {
    setActiveTopic(topic);
    setFilterKey((k) => k + 1);
  };

  return (
    <div className="animate-page-enter">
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
            Journal
          </span>
        </nav>
      </div>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-8 pb-16 lg:pb-24">
        <div className="border-b border-light-outline-variant pb-10 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="animate-hero-1 font-mono text-mono-sm text-accent tracking-wide inline-block mb-3">
              Alder &amp; Loom Notes · {JOURNAL_ARTICLES.length} Published Essays
            </span>
            <MaskedHeadline
              as="h1"
              lines={['Notes from the', 'joinery floor.']}
              className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface font-normal"
            />
            <p className="animate-hero-2 font-body text-body-lg text-light-on-surface-variant mt-4 max-w-prose">
              Long-form dispatches on single-log American walnut selection, wedged mortise-and-tenon
              joinery, Belgian flax weaving, and warm interior illumination.
            </p>
          </div>

          <div
            className="animate-hero-3 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter journal essays by topic"
          >
            {JOURNAL_TOPICS.map((topic) => {
              const isSelected = activeTopic === topic.value;
              return (
                <button
                  key={topic.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleTopic(topic.value)}
                  className={`px-4 py-1.5 min-h-[36px] rounded-full font-body text-label-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary border border-light-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:bg-light-surface-container-low'
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={filterKey}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
        >
          {filtered.map((article, idx) => (
            <ScrollReveal key={article.slug} delayMs={idx * 70} variant="scale">
              <a
                href={buildArticleUrl(article.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(buildArticleUrl(article.slug));
                }}
                className="block h-full group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
              >
                <TiltCard
                  maxTilt={3.5}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col hover:border-light-primary"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-light-surface-container-low">
                    <ResilientImage
                      src={article.coverImg}
                      alt={article.coverAlt}
                      fallbackLabel={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant">
                        <span className="text-accent">{article.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.date}</span>
                      </div>
                      <h2 className="font-headline text-[1.9rem] leading-[2.15rem] text-light-on-surface font-normal group-hover:text-light-primary transition-colors text-balance">
                        {article.title}
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {article.author} · {article.authorRole}
                      </span>
                      <span className="inline-flex items-center gap-1 font-body text-label-sm font-semibold text-light-primary whitespace-nowrap">
                        <span>Read</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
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
