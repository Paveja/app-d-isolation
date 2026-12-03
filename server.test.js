const test = require('node:test');
const assert = require('node:assert');
const { isAllowed } = require('./server');

test('accepts the right header', () => {
  assert.ok(isAllowed({ 'x-other-code': 'KIWI19' }));
});
