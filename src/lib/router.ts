export type AppRoute =
  | { page: 'home' }
  | { page: 'catalogue' }
  | { page: 'materials' }
  | { page: 'joinery' }
  | { page: 'journal' }
  | { page: 'article'; slug: string }
  | { page: 'piece'; slug: string }
  | { page: 'gallery' }
  | { page: 'plate'; slug: string };

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/catalogue') return { page: 'catalogue' };
  if (clean === '/materials') return { page: 'materials' };
  if (clean === '/joinery') return { page: 'joinery' };
  if (clean === '/journal') return { page: 'journal' };
  if (clean === '/gallery') return { page: 'gallery' };

  const articleMatch = clean.match(/^\/journal\/([a-z0-9-]+)$/i);
  if (articleMatch) {
    return { page: 'article', slug: articleMatch[1] };
  }

  const pieceMatch = clean.match(/^\/pieces\/([a-z0-9-]+)$/i);
  if (pieceMatch) {
    return { page: 'piece', slug: pieceMatch[1] };
  }

  const plateMatch = clean.match(/^\/gallery\/([a-z0-9-]+)$/i);
  if (plateMatch) {
    return { page: 'plate', slug: plateMatch[1] };
  }

  return { page: 'home' };
}

export function buildArticleUrl(slug: string): string {
  return `/journal/${slug}`;
}

export function buildPieceUrl(slug: string): string {
  return `/pieces/${slug}`;
}

export function buildGalleryUrl(slug: string): string {
  return `/gallery/${slug}`;
}

export function navigateTo(path: string, replace = false): void {
  if (window.location.pathname === path && !replace) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (replace) {
    window.history.replaceState({}, '', path);
  } else {
    window.history.pushState({}, '', path);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
}
