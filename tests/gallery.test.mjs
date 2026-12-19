import assert from 'node:assert/strict';
import test from 'node:test';
import { createPage, until } from './page-fixture.mjs';

test('reduced motion keeps gallery controls usable through hydration, filtering, and lightbox navigation', async (t) => {
  const { errors, hydrate } = await createPage(t, '/gallery/');
  const menu = document.querySelector('header [aria-expanded]');
  const hero = document.querySelector('[data-hero] h1');
  const cards = () => document.querySelectorAll('main section:nth-child(2) button');
  const count = cards().length;
  await hydrate();
  menu.click();
  await until(() => menu.getAttribute('aria-expanded') === 'true');
  assert.equal(document.querySelector('[data-hero] h1'), hero);
  assert.ok(!document.documentElement.classList.contains('lenis'));
  menu.click();
  await until(() => menu.getAttribute('aria-expanded') === 'false');
  const specialists = [...document.querySelectorAll('button[aria-pressed]')].find(
    (el) => el.textContent === 'Specialists'
  );
  specialists.click();
  await until(() => cards().length < count && cards().length > 1);
  assert.equal(specialists.getAttribute('aria-pressed'), 'true');
  assert.ok([...cards()].every((el) => el.style.opacity !== '0'));
  cards()[0].click();
  const dialog = () => document.querySelector('[role="dialog"]');
  await until(() => dialog());
  const title = dialog().getAttribute('aria-label');
  const key = (key) => window.dispatchEvent(new window.KeyboardEvent('keydown', { key }));
  key('ArrowRight');
  await until(() => dialog().getAttribute('aria-label') !== title);
  key('Escape');
  await until(() => !dialog());
  assert.deepEqual(errors, []);
});
