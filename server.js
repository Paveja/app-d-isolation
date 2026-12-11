const fs = require('fs');
const http = require('http');
const path = require('path');
const HEADER = 'X-Other-Code';
const VALUE = 'KIWI19';
const page = fs.readFileSync(path.join(__dirname, 'index.html'));

function isAllowed(headers) {
  return headers[HEADER.toLowerCase()] === VALUE;
}

if (require.main === module) {
  http.createServer((req, res) => {
    if (!isAllowed(req.headers)) {
      res.writeHead(403);
      res.end();
      return;
    }

    if (req.url === '/' || req.url === '/index.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(page);
      return;
    }

    res.writeHead(404);
    res.end('Not found');
  }).listen(process.env.PORT || 3004);
}
module.exports = { isAllowed };
