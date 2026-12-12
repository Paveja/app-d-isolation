const test = require('node:test');
const assert = require('node:assert');
const { createHandler, isAllowed } = require('./server');

test('accepts the right header', () => {
  assert.ok(isAllowed({ 'x-other-code': 'KIWI19' }));
});

function request({ method = 'GET', url = '/', headers = {} } = {}) {
  const response = {
    writeHead(status, responseHeaders = {}) {
      this.status = status;
      this.headers = responseHeaders;
    },
    end(body = '') {
      this.body = body.toString();
    },
  };

  createHandler()({ method, url, headers }, response);
  return response;
}

test('serves the webpage to an allowed request', () => {
  const response = request({ headers: { 'x-other-code': 'KIWI19' } });

  assert.equal(response.status, 200);
  assert.match(response.headers['Content-Type'], /text\/html/);
  assert.match(response.body, /A quieter place/);
  assert.match(response.body, /<style>/);
  assert.match(response.body, /--ink:/);
});

test('keeps the webpage behind the existing header gate', () => {
  const response = request();

  assert.equal(response.status, 403);
  assert.equal(response.body, '');
});

test('returns 404 for an unknown allowed path', () => {
  const response = request({
    url: '/missing',
    headers: { 'x-other-code': 'KIWI19' },
  });

  assert.equal(response.status, 404);
});

test('rejects methods other than GET', () => {
  const response = request({
    method: 'POST',
    headers: { 'x-other-code': 'KIWI19' },
  });

  assert.equal(response.status, 405);
  assert.equal(response.headers.Allow, 'GET');
});
