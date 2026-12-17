const RAW_BASE = import.meta.env.BASE_URL ?? '/izoAqua';
const NORMALIZED_BASE = RAW_BASE.endsWith('/') ? RAW_BASE.slice(0, -1) : RAW_BASE;

/**
 * Prefix any internal route or public asset path with the configured Astro base (/izoAqua).
 * External URLs, hash-only links, mailto:, and tel: links are returned unchanged.
 */
export function withBase(path: string): string {
  if (
    !path ||
    path.startsWith('#') ||
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:')
  ) {
    return path;
  }

  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (cleanPath === '/') {
    return `${NORMALIZED_BASE}/`;
  }
  return `${NORMALIZED_BASE}${cleanPath}`;
}

export function absoluteUrl(path: string): string {
  const site = (import.meta.env.SITE ?? 'https://ggrowb.github.io').replace(/\/$/, '');
  return `${site}${withBase(path)}`;
}
