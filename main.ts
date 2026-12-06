// news-image-20261206 entry (Node 22, standard library only).
// Validates the fixed front-page picture entry.png (a complete PNG,
// at most 1024x1024 and 1 MiB) and writes it byte for byte into the
// output directory. Deterministic: no network, clock or randomness.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';

const LIMIT_BYTES = 1024 * 1024;
const LIMIT_SIDE = 1024;

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buf: Buffer, start: number, end: number): number {
  let crc = 0xffffffff;
  for (let i = start; i < end; i++)
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function inspectPng(buf: Buffer): { width: number; height: number } {
  const signature = '89504e470d0a1a0a';
  if (buf.length < 33 || buf.subarray(0, 8).toString('hex') !== signature)
    throw new Error('entry.png is not a PNG file');
  if (buf.readUInt32BE(8) !== 13 || buf.toString('ascii', 12, 16) !== 'IHDR')
    throw new Error('entry.png does not open with a 13-byte IHDR chunk');
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width < 1 || height < 1 || width > LIMIT_SIDE || height > LIMIT_SIDE)
    throw new Error(`entry.png is ${width}x${height}, outside 1..${LIMIT_SIDE} per side`);
  const bitDepth = buf[24];
  const colorType = buf[25];
  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[colorType];
  if (channels === undefined || ![1, 2, 4, 8, 16].includes(bitDepth))
    throw new Error(`entry.png has color type ${colorType} at ${bitDepth} bits, not a plain PNG layout`);

  let offset = 8;
  const idat: Buffer[] = [];
  for (;;) {
    if (offset + 12 > buf.length)
      throw new Error('entry.png ends inside a chunk header');
    const length = buf.readUInt32BE(offset);
    const chunkEnd = offset + 12 + length;
    if (chunkEnd > buf.length)
      throw new Error('entry.png ends inside a chunk body');
    const kind = buf.toString('ascii', offset + 4, offset + 8);
    if (buf.readUInt32BE(chunkEnd - 4) !== crc32(buf, offset + 4, chunkEnd - 4))
      throw new Error(`entry.png chunk ${kind} fails its CRC32 check`);
    if (kind === 'IDAT') idat.push(buf.subarray(offset + 8, chunkEnd - 4));
    offset = chunkEnd;
    if (kind === 'IEND') break;
  }
  if (offset !== buf.length)
    throw new Error('entry.png carries trailing bytes after IEND');
  if (idat.length === 0)
    throw new Error('entry.png contains no IDAT image data');
  // CRCs alone cannot catch image data that was corrupted and re-checksummed,
  // so inflate the IDAT stream and require exactly one filter byte plus one
  // packed scanline of pixels per row.
  const rowBytes = 1 + Math.ceil((width * channels * bitDepth) / 8);
  const raw = inflateSync(Buffer.concat(idat));
  if (raw.length !== rowBytes * height)
    throw new Error(`entry.png inflates to ${raw.length} bytes, not ${rowBytes * height} for ${width}x${height}`);
  return { width, height };
}

const picture = readFileSync(new URL('./entry.png', import.meta.url));
if (picture.length > LIMIT_BYTES)
  throw new Error(`entry.png is ${picture.length} bytes, over the 1 MiB limit`);
const { width, height } = inspectPng(picture);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
writeFileSync(target, picture);
if (!readFileSync(target).equals(picture))
  throw new Error('the written entry.png differs from the source picture');
console.log(`wrote ${target} (${width}x${height}, ${picture.length} bytes)`);
