const http = require('http');
const HEADER = 'X-Other-Code';
const VALUE = 'KIWI19';

function isAllowed(headers) {
  return headers[HEADER.toLowerCase()] === VALUE;
}

if (require.main === module) {
  http.createServer((req, res) => {
    res.writeHead(isAllowed(req.headers) ? 200 : 403);
    res.end();
  }).listen(process.env.PORT || 3004);
}
module.exports = { isAllowed };
