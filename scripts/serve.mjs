import { createReadStream } from 'node:fs';
import { createServer } from 'node:http';

const output = new URL('../dist/', import.meta.url);
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/preview.jpg', ['preview.jpg', 'image/jpeg']],
]);

createServer((request, response) => {
  const entry = files.get(new URL(request.url, 'http://localhost').pathname);
  if (!entry) {
    response.writeHead(404).end();
    return;
  }
  const [path, type] = entry;
  const stream = createReadStream(new URL(path, output));
  stream.on('error', () => response.writeHead(404).end('Ejecuta npm run build primero.'));
  stream.on('open', () => {
    response.setHeader('Content-Type', type);
    stream.pipe(response);
  });
}).listen(4173, '127.0.0.1', () => {
  console.log('Editor disponible en http://127.0.0.1:4173');
});
