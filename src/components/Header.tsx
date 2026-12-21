import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { AppRoute, navigateTo } from '../lib/router';

interface HeaderProps {
  route: AppRoute;
  quoteCount: number;
  badgePulseKey: number;
  onOpenQuoteDrawer: () => void;
}

export function Header({
  route,
  quoteCount,
  badgePulseKey,
  onOpenQuoteDrawer,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navItems: {
    key: string;
    label: string;
    href: string;
    active: boolean;
  }[] = [
    {
      key: 'catalogue',
      label: 'Catalogue',
      href: '/catalogue',
      active: route.page === 'catalogue' || route.page === 'piece',
    },
    {
      key: 'materials',
      label: 'Timber & Linen',
      href: '/materials',
      active: route.page === 'materials',
    },
    {
      key: 'joinery',
      label: 'Joinery',
      href: '/joinery',
      active: route.page === 'joinery',
    },
    {
      key: 'gallery',
      label: 'Gallery',
      href: '/gallery',
      active: route.page === 'gallery' || route.page === 'plate',
    },
    {
      key: 'journal',
      label: 'Journal',
      href: '/journal',
      active: route.page === 'journal' || route.page === 'article',
    },
  ];

  return (
    <header
      className={`sticky top-0 z-30 border-b border-light-outline-variant transition-all duration-300 ${
        scrolled
          ? 'bg-light-surface/92 backdrop-blur-md shadow-[0_8px_28px_-20px_rgba(66,36,13,0.45)]'
          : 'bg-light-surface/96 backdrop-blur-xs'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/');
          }}
          className="flex items-center gap-2 group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-xs"
        >
          <span className="w-7 h-7 rounded-sm bg-light-primary text-light-on-primary inline-flex items-center justify-center font-headline text-title-lg transition-transform duration-300 ease-out group-hover:rotate-[-6deg] group-hover:scale-105">
            A
          </span>
          <span className="font-headline text-headline-md text-light-on-surface tracking-tight leading-none">
            Alder &amp; Loom
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                navigateTo(item.href);
              }}
              className={`ink-underline font-body text-label-lg whitespace-nowrap shrink-0 py-1 transition-colors duration-150 ${
                item.active
                  ? 'is-active text-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuoteDrawer}
            className="btn-sheen inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 min-h-[40px] rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <FileText className="w-[17px] h-[17px] shrink-0" aria-hidden="true" />
            <span>Quote List</span>
            <span
              key={badgePulseKey}
              className="badge-pop inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-accent text-light-on-secondary font-mono text-mono-sm tabular-nums leading-none"
            >
              {quoteCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface px-6 py-4 flex flex-col gap-3 animate-page-enter"
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                navigateTo(item.href);
              }}
              className={`font-body text-label-lg py-2 border-b border-light-outline-variant/50 last:border-b-0 ${
                item.active ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
