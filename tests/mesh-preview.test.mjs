import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
const source = html.slice(html.indexOf('function stlPreviewWorker(){'), html.indexOf('let previewWorker=null'));
const initializeWorker = new Function('self', source + '\nstlPreviewWorker();');

function readStl(file, quality = 'auto') {
  return new Promise((resolve, reject) => {
    const self = {postMessage(message) {
      if (message.kind === 'mesh') resolve(message);
      if (message.kind === 'error') reject(new Error(message.message));
    }};
    initializeWorker(self);
    self.onmessage({data: {file, quality}});
  });
}

function plane(N) {
  const triangles = 2 * N * N;
  const bytes = Buffer.alloc(84 + 50 * triangles);
  bytes.writeUInt32LE(triangles, 80);
  let index = 0;
  function face(ax, ay, bx, by, cx, cy) {
    const k = 84 + 50 * index++ + 12;
    bytes.writeFloatLE(ax, k); bytes.writeFloatLE(ay, k + 4);
    bytes.writeFloatLE(bx, k + 12); bytes.writeFloatLE(by, k + 16);
    bytes.writeFloatLE(cx, k + 24); bytes.writeFloatLE(cy, k + 28);
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    face(x, y, x + 1, y, x + 1, y + 1);
    face(x, y, x + 1, y + 1, x, y + 1);
  }
  return new File([bytes], 'synthetic-plane.stl');
}

const small = await readStl(plane(2));
assert.equal(small.count, 8);
assert.equal(small.originalCount, 8);
assert.equal(small.simplified, false);

const ascii = new File([
  'solid test\nfacet normal 0 0 1\nouter loop\nvertex 0 0 0\n',
  'vertex 1 0 0\nvertex 0 1 0\nendloop\nendfacet\nendsolid test'
], 'synthetic-ascii.stl');
assert.equal((await readStl(ascii)).count, 1);
await assert.rejects(readStl(new File(['Not an STL file'], 'invalid.stl')));
console.log('PASS: JavaScript syntax, binary STL, ASCII STL and malformed input rejection.');

if (process.argv.includes('--large')) {
  const N = 1040;
  const largeFile = plane(N);
  assert(largeFile.size > 100_000_000);
  const preview = await readStl(largeFile);
  assert.equal(preview.originalCount, 2 * N * N);
  assert(preview.simplified && preview.count > 0 && preview.count <= 750_000);
  assert.equal(preview.data.length, preview.count * 18);
  assert.equal(preview.wire.length, preview.count * 36);
  for (let i = 0; i < preview.data.length; i += 6) {
    assert(Number.isFinite(preview.data[i]));
    assert(Math.abs(preview.data[i + 5] - 1) < 1e-5);
  }
  console.log(`PASS: ${preview.originalCount.toLocaleString()} → ${preview.count.toLocaleString()} triangles; ${largeFile.size.toLocaleString()} bytes, valid buffers and normals.`);
}
