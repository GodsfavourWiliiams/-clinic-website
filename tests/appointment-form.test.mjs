import assert from 'node:assert/strict';
import test from 'node:test';
import { createPage, until } from './page-fixture.mjs';

function enter(input, value) {
  const { set } = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value');
  set.call(input, value);
  input.dispatchEvent(new window.Event('input', { bubbles: true }));
}

test('hero and contact forms mark individual errors without adding content', async (t) => {
  const { errors, hydrate } = await createPage(t, '/');
  window.IntersectionObserver = globalThis.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  await hydrate();
  await until(() => document.querySelector('input[type=date]').min);
  const forms = [...document.forms];
  assert.equal(forms.length, 3);
  const contact = document.querySelector('#contact [data-panel]');
  assert.equal(document.querySelectorAll('#contact form').length, 1);
  assert.ok(contact.querySelector('svg[viewBox="0 0 460 472"]'));
  assert.equal(
    contact.querySelector('button[type="submit"]').textContent.trim(),
    'Book Appointment'
  );

  for (const form of forms) {
    const [name, email, date] = form.querySelectorAll('input');
    const submit = form.querySelector('button[type=submit]');
    const content = form.textContent;
    const invalid = () => [...form.querySelectorAll('input[aria-invalid=true]')];
    assert.equal(invalid().length, 0);
    submit.click();
    await until(() => document.activeElement === name);
    assert.deepEqual(invalid(), [name, email, date]);
    assert.ok(invalid().every((input) => input.getAttribute('aria-description')));
    assert.equal(form.textContent, content);
    assert.equal(form.querySelector('[role=alert]'), null);
    assert.equal(document.querySelectorAll('input[aria-invalid=true]').length, 3);

    enter(name, 'Demo Patient');
    enter(email, 'incomplete');
    enter(date, '2000-01-01');
    await until(() => invalid().length === 2);
    assert.deepEqual(invalid(), [email, date]);
    submit.click();
    await until(() => document.activeElement === email);
    assert.equal(form.textContent, content);
    enter(email, 'demo@example.com');
    enter(date, date.min);
    await until(() => invalid().length === 0);
    submit.click();
    await until(() => !form.isConnected);
  }
  assert.equal(
    JSON.parse(window.localStorage.getItem('medicare_plus_appointments')).length,
    forms.length
  );
  assert.deepEqual(errors, []);
});
