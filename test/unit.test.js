const test = require('node:test');
const assert = require('node:assert');
const { validateTitle, createStore } = require('../src/tasks');

test('rejects missing, blank and overlong titles', () => {
  assert.ok(validateTitle(undefined));
  assert.ok(validateTitle('   '));
  assert.ok(validateTitle('a'.repeat(101)));
});

test('accepts a valid title', () => {
  assert.strictEqual(validateTitle('Study CI/CD'), null);
});

test('adds trimmed tasks with increasing ids', () => {
  const store = createStore();
  assert.strictEqual(store.add('  one ').title, 'one');
  assert.strictEqual(store.add('two').id, 2);
  assert.strictEqual(store.list().length, 2);
});
