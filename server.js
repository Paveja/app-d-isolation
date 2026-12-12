const http = require('http');
const fs = require('fs');
const path = require('path');
const HEADER = 'X-Other-Code';
const VALUE = 'KIWI19';
const PAGE = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
const STYLES = fs.readFileSync(path.join(__dirname, 'public', 'styles.css'), 'utf8');
const PAGE_WITH_STYLES = PAGE.replace('<!-- INLINE_STYLES -->', `<style>\n${STYLES}\n</style>`);

function isAllowed(headers) {
  return headers[HEADER.toLowerCase()] === VALUE;
}

function createHandler() {
  return (req, res) => {
    if (!isAllowed(req.headers)) {
      res.writeHead(403);
      res.end();
      return;
    }

    if (req.method !== 'GET') {
      res.writeHead(405, { Allow: 'GET' });
      res.end();
      return;
    }

    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (pathname === '/' || pathname === '/index.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(PAGE_WITH_STYLES);
      return;
    }

    res.writeHead(404);
    res.end();
  };
}

if (require.main === module) {
  http.createServer(createHandler()).listen(process.env.PORT || 3004);
}
module.exports = { createHandler, isAllowed };
