import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { setTimeout as wait } from 'node:timers/promises';
import { JSDOM } from 'jsdom';

export async function until(check) {
  for (let i = 0; i < 100; i++) {
    if (check()) return;
    await wait(12);
  }
  assert.fail('Timed out waiting for ' + check);
}

export async function createPage(t, path) {
  const html = await readFile('dist' + path + 'index.html', 'utf8');
  const { window } = new JSDOM(html, { url: 'http://localhost' + path, pretendToBeVisual: true });
  t.after(() => window.close());
  const errors = [];
  window.addEventListener('error', (event) => errors.push(event.message));
  window.matchMedia = (media) => ({
    media,
    matches: media.includes(': reduce)'),
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  });
  for (const name of [
    'window',
    'document',
    'location',
    'HTMLElement',
    'HTMLImageElement',
    'Element',
    'SVGElement',
    'MutationObserver',
    'Node',
    'NodeList',
  ]) {
    globalThis[name] = window[name];
  }
  for (const name of ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) {
    globalThis[name] = window[name].bind(window);
  }

  const entry = document.querySelector('script[type="module"]').getAttribute('src');
  return { errors, hydrate: () => import('../dist' + entry) };
}
