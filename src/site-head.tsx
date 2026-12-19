import displayFont from '@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2?url';
import bodyFont from '@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2?url';
import type { SiteLink } from './data/navigation';
import { pageInfo } from './data/page-info';
import { origin, siteName, xHandle, placeholder, profiles, contactEmail } from './data/site';

const verifications = {
  'google-site-verification': import.meta.env.VITE_GOOGLE_SITE_VERIFICATION,
  'msvalidate.01': import.meta.env.VITE_BING_SITE_VERIFICATION,
  'p:domain_verify': import.meta.env.VITE_PINTEREST_SITE_VERIFICATION,
  'facebook-domain-verification': import.meta.env.VITE_FACEBOOK_DOMAIN_VERIFICATION,
};

export default function SiteHead({ route }: { route: SiteLink }) {
  const { title, description, type, alt, headline } = pageInfo[route.page];
  const url = origin + route.href;
  const image = `${origin}/social/${route.page}.jpg`;
  const imageAlt = [siteName, headline.join(' '), alt].join(' — ');
  const clinic = { '@id': origin + '/#clinic' };
  const site = { '@id': origin + '/#website' };
  const accounts = Object.values(profiles).filter(Boolean);
  const breadcrumbs =
    route.page === 'home'
      ? undefined
      : {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
            { '@type': 'ListItem', position: 2, name: route.label, item: url },
          ],
        };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...clinic,
        '@type': 'MedicalClinic',
        name: siteName,
        url: origin + '/',
        email: contactEmail,
        logo: origin + '/icon-512.png',
        sameAs: accounts.length ? accounts : undefined,
      },
      {
        ...site,
        '@type': 'WebSite',
        url: origin + '/',
        name: siteName,
        publisher: clinic,
        inLanguage: 'en',
      },
      {
        '@type': type,
        '@id': url + '#page',
        url,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: site,
        about: clinic,
        breadcrumb: breadcrumbs,
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: image,
          width: 1200,
          height: 630,
          caption: imageAlt,
        },
      },
    ],
  };
  const robots =
    placeholder || import.meta.env.DEV
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  return (
    <>
      <link rel="preload" href={displayFont} as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href={bodyFont} as="font" type="font/woff2" crossOrigin="anonymous" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <meta name="application-name" content={siteName} />
      <meta name="apple-mobile-web-app-title" content={siteName} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      {image.startsWith('https:') && <meta property="og:image:secure_url" content={image} />}
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      {xHandle && <meta name="twitter:site" content={xHandle} />}
      {xHandle && <meta name="twitter:creator" content={xHandle} />}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      {Object.entries(verifications).map(([name, code]) =>
        code ? <meta key={name} name={name} content={code} /> : null
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />
    </>
  );
}
