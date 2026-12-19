export const SITE_LINKS = [
  { page: 'home', label: 'Home', href: '/' },
  { page: 'about', label: 'About', href: '/about/' },
  { page: 'services', label: 'Services', href: '/services/' },
  { page: 'gallery', label: 'Gallery', href: '/gallery/' },
] as const;

export type SiteLink = (typeof SITE_LINKS)[number];
export type PageKey = SiteLink['page'];

export function routeForPath(path: string): SiteLink {
  const slug = path
    .replace(/\/index\.html$/, '/')
    .replace(/^\/|\/$/g, '')
    .toLowerCase();
  return SITE_LINKS.find((link) => link.page === slug) ?? SITE_LINKS[0];
}
