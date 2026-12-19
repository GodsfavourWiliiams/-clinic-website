import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './app';
import { routeForPath } from './data/navigation';
import SiteHead from './site-head';

export { SITE_LINKS } from './data/navigation';
export { origin, siteName, placeholder } from './data/site';
export { pageInfo } from './data/page-info';

export function renderPage(template: string, path: string) {
  const route = routeForPath(path);
  const head = renderToStaticMarkup(<SiteHead route={route} />);
  const content = renderToString(<App currentPage={route.page} />);
  return template
    .replace('<!--site-head-->', () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
}

export { siteFiles } from '../scripts/site-files';
