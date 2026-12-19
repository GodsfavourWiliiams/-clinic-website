import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';
import { loadImage } from '@napi-rs/canvas';
import { JSDOM } from 'jsdom';

const pages = ['/', '/about/', '/services/', '/gallery/'];
const output = (path) => readFile('dist' + path, 'utf8');
const cssLinks = 'link[rel="stylesheet"]';

test('the built site has consistent search results and independent social cards', async () => {
  const sitemap = new JSDOM(await output('/sitemap.xml'), { contentType: 'text/xml' });
  const locations = [...sitemap.window.document.querySelectorAll('url > loc')].map(
    (loc) => loc.textContent
  );
  const origin = new URL(locations[0]).origin;
  const manifest = JSON.parse(await output('/site.webmanifest'));
  assert.deepEqual(
    locations,
    pages.map((path) => origin + path)
  );
  assert.ok((await output('/robots.txt')).includes('Sitemap: ' + origin + '/sitemap.xml'));
  for (const icon of manifest.icons) {
    assert.ok((await stat('dist' + icon.src)).size);
  }

  const titles = new Set();
  const descriptions = new Set();
  const cards = new Set();
  for (const path of pages) {
    const html = await output(path + 'index.html');
    const { document } = new JSDOM(html).window;
    const canonical = origin + path;
    const meta = (key) =>
      document.head.querySelector(`meta[name="${key}"],meta[property="${key}"]`)?.content;
    assert.equal(document.querySelectorAll('h1').length, 1);
    assert.equal(document.head.querySelectorAll('title').length, 1);
    assert.equal(document.head.querySelector('link[rel="canonical"]').href, canonical);
    assert.equal(meta('og:url'), canonical);
    assert.equal(meta('og:site_name'), manifest.name);
    assert.equal(meta('twitter:card'), 'summary_large_image');
    assert.ok(meta('description') && document.title.includes(manifest.name));
    if (origin === 'https://example.com') {
      assert.equal(meta('robots'), 'noindex, nofollow');
    }
    const image = new URL(meta('og:image'));
    assert.equal(image.origin, origin);
    const card = await loadImage(await readFile('dist' + image.pathname));
    assert.deepEqual([card.width, card.height], [1200, 630]);
    for (const network of ['twitter', 'og']) {
      assert.equal(meta(network + ':title'), document.title);
      assert.equal(meta(network + ':description'), meta('description'));
      assert.equal(meta(network + ':image'), image.href);
      assert.ok(meta(network + ':image:alt'));
    }
    const graph = JSON.parse(
      document.head.querySelector('script[type="application/ld+json"]').textContent
    )['@graph'];
    assert.ok(
      graph.some((item) => item['@type'] === 'MedicalClinic' && item.name === manifest.name)
    );
    const page = graph.find((item) => item['@id'] === canonical + '#page');
    assert.equal(page.url, canonical);
    assert.equal(page.primaryImageOfPage.url, image.href);
    if (path !== '/') assert.equal(page.breadcrumb.itemListElement.at(-1).item, canonical);
    titles.add(document.title);
    descriptions.add(meta('description'));
    cards.add(image.href);
    for (const el of document.querySelectorAll(
      'img[src], image[href], link[rel="icon"], link[rel="apple-touch-icon"]'
    )) {
      const file = el.getAttribute('src') ?? el.getAttribute('href');
      assert.ok(file.startsWith('/') && (await stat('dist' + file)).size, file);
    }
  }
  for (const collection of [titles, descriptions, cards])
    assert.equal(collection.size, pages.length);
});

test('the initial document loads Tailwind and both fonts without waiting for hydration', async () => {
  const template = new JSDOM(await readFile('index.html', 'utf8')).window.document;
  assert.equal(template.head.querySelector(cssLinks).href, '/src/index.css');
  for (const path of pages) {
    const { document } = new JSDOM(await output(path + 'index.html')).window;
    const css = await output(document.head.querySelector(cssLinks).href);
    const fonts = document.head.querySelectorAll('link[as="font"][rel="preload"]');
    assert.equal(fonts.length, 2);
    for (const font of fonts) {
      assert.ok(css.includes(font.href) && (await stat('dist' + font.href)).size);
    }
    assert.ok(css.includes('.max-w-350') && css.includes('.w-\\[90\\%\\]'));
    for (const selector of [
      'header > div',
      '[data-hero] > div.relative',
      'footer > div:first-child',
      'footer > div:last-child',
    ]) {
      const wrapper = document.querySelector(selector);
      for (const name of ['w-[90%]', 'max-w-350', 'mx-auto'])
        assert.ok(wrapper.classList.contains(name), path + ' ' + selector);
    }
    assert.ok(document.querySelector('[data-hero] .hero-line'));
    assert.equal(document.querySelectorAll('header .hero-line, header .hero-form').length, 0);
    if (path === '/') assert.equal(document.querySelectorAll('.hero-form form').length, 2);
  }
});
