import { navigateTo } from '../lib/router';

const FOOTER_LINKS = [
  { href: '/catalogue', label: 'Catalogue' },
  { href: '/materials', label: 'Timber & Linen' },
  { href: '/joinery', label: 'Joinery' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/journal', label: 'Journal' },
];

export function Footer() {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface py-10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="font-headline text-headline-md text-light-on-surface leading-tight hover:text-light-primary transition-colors"
          >
            Alder &amp; Loom
          </a>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            Heritage Timber Workshop · Portland &amp; Copenhagen
          </span>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-mono-sm text-light-on-surface-variant">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(link.href);
              }}
              className="ink-underline hover:text-light-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <span aria-hidden="true">·</span>
          <a
            href="mailto:quotes@alderandloom.com"
            className="ink-underline hover:text-light-primary transition-colors"
          >
            quotes@alderandloom.com
          </a>
        </nav>
      </div>
    </footer>
  );
}
