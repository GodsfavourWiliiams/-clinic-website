export const SITE_LINKS = [
  { page: 'home', label: 'Home', href: '#/' },
  { page: 'about', label: 'About', href: '#/about' },
  { page: 'services', label: 'Services', href: '#/services' },
  { page: 'gallery', label: 'Gallery', href: '#/gallery' },
] as const;

export type PageKey = (typeof SITE_LINKS)[number]['page'];

export function pageFromHash(hash: string): PageKey {
  const page = hash.replace(/^#\/?/, '').toLowerCase();
  return SITE_LINKS.find((link) => link.page === page)?.page ?? 'home';
}
