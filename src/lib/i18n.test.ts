import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { DEFAULT_LANG, translate } from './i18n';
test('German is the default language for new visits', () => {
  assert.equal(DEFAULT_LANG, 'de');
  assert.equal(translate(DEFAULT_LANG, 'Products'), 'Produkte');
});
