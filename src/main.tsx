import { hydrateRoot } from 'react-dom/client';
import App from './app';
import { routeForPath, SITE_LINKS } from './data/navigation';

function redirectLegacyRoute() {
  const slug = location.hash.replace(/^#\/?/, '').toLowerCase();
  const legacy = SITE_LINKS.find(
    (link) => link.page === slug || link.href === location.hash.slice(1)
  );
  if (legacy) location.replace(legacy.href + location.search);
  return Boolean(legacy);
}

if (!redirectLegacyRoute()) {
  window.addEventListener('hashchange', redirectLegacyRoute);
  hydrateRoot(
    document.getElementById('root')!,
    <App currentPage={routeForPath(location.pathname).page} />
  );
}
