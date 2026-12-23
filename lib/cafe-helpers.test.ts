import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterMenuByCategory,
  stepSlideIndex,
  toggleOverlay,
} from './cafe-helpers';
import { buildTelHref, shouldShowDesktopPhonePopup } from './order-action';
import { MENU_ITEMS } from './cafe-data';

test('toggleOverlay ensures only one overlay can be open at a time', () => {
  assert.equal(toggleOverlay('none', 'mobile-menu'), 'mobile-menu');
  assert.equal(toggleOverlay('mobile-menu', 'mobile-menu'), 'none');
  assert.equal(toggleOverlay('mobile-menu', 'coffee-fab'), 'coffee-fab');
  assert.equal(toggleOverlay('coffee-fab', 'mobile-menu'), 'mobile-menu');
  assert.equal(toggleOverlay('coffee-fab', 'coffee-fab'), 'none');
});

test('stepSlideIndex wraps cleanly forwards and backwards', () => {
  assert.equal(stepSlideIndex(0, 1, 3), 1);
  assert.equal(stepSlideIndex(2, 1, 3), 0);
  assert.equal(stepSlideIndex(0, -1, 3), 2);
  assert.equal(stepSlideIndex(1, -1, 3), 0);
  assert.equal(stepSlideIndex(0, 1, 0), 0);
});

test('filterMenuByCategory returns exact matching category items', () => {
  const coffee = filterMenuByCategory(MENU_ITEMS, 'coffee');
  assert.equal(coffee.length, 4);
  assert.ok(coffee.every((i) => i.category === 'coffee'));

  const desserts = filterMenuByCategory(MENU_ITEMS, 'desserts');
  assert.equal(desserts.length, 4);
  assert.ok(desserts.every((i) => i.category === 'desserts'));
});

test('buildTelHref strips formatting characters safely', () => {
  assert.equal(buildTelHref('+1 (503) 555-0194'), 'tel:+15035550194');
  assert.equal(buildTelHref('503-555-0194'), 'tel:5035550194');
});

test('shouldShowDesktopPhonePopup distinguishes desktop vs mobile devices', () => {
  assert.equal(
    shouldShowDesktopPhonePopup('Mozilla/5.0 (Macintosh; Intel Mac OS X)', false, 1440),
    true,
  );
  assert.equal(
    shouldShowDesktopPhonePopup('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)', true, 375),
    false,
  );
  assert.equal(
    shouldShowDesktopPhonePopup('Mozilla/5.0 (Linux; Android 14)', true, 390),
    false,
  );
  assert.equal(
    shouldShowDesktopPhonePopup('Mozilla/5.0 (X11; Linux x86_64)', true, 400),
    false,
  );
});
