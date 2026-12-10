const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { verifyImageMagicBytes } = require('../src/middleware/upload');

function temporaryFile(bytes) {
  const filePath = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'vericlaim-')), 'image.bin');
  fs.writeFileSync(filePath, bytes);
  return filePath;
}

test('accepts JPEG file signatures', () => {
  const filePath = temporaryFile(Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0]));
  assert.equal(verifyImageMagicBytes(filePath), true);
  fs.rmSync(path.dirname(filePath), { recursive: true });
});

test('accepts PNG file signatures', () => {
  const filePath = temporaryFile(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  assert.equal(verifyImageMagicBytes(filePath), true);
  fs.rmSync(path.dirname(filePath), { recursive: true });
});

test('rejects text and truncated files', () => {
  const textPath = temporaryFile(Buffer.from('not an image'));
  const emptyPath = temporaryFile(Buffer.alloc(2));
  assert.equal(verifyImageMagicBytes(textPath), false);
  assert.equal(verifyImageMagicBytes(emptyPath), false);
  fs.rmSync(path.dirname(textPath), { recursive: true });
  fs.rmSync(path.dirname(emptyPath), { recursive: true });
});
