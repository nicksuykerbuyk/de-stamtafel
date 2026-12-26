/**
 * Eenmalig bij de overzet: haalt de foto's van de oude WordPress-site op en verkleint ze tot max. 2400 px.
 *   node scripts/haal-fotos.mjs                 → echte foto's downloaden (oude site moet bereikbaar zijn)
 *   node scripts/haal-fotos.mjs --plaatshouder  → grijze vlakken maken waar een foto nog ontbreekt
 */
import sharp from 'sharp';
import { readFile, access, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const root = new URL('../src/assets/', import.meta.url).pathname;
const lijst = JSON.parse(await readFile(new URL('./fotos.json', import.meta.url)));
for (let i = 1; i <= 32; i++) {
  const bron = i <= 12 ? `Kempengoud-x-De-Stamtafel-${i}.jpg` : `Kempengoud-x-De-Stamtafel${i}.jpg`;
  lijst[`events/kempengoud-${String(i).padStart(2, '0')}.jpg`] = bron;
}
const plaatshouder = process.argv.includes('--plaatshouder');
let fout = 0;
for (const [doel, bron] of Object.entries(lijst)) {
  const pad = root + doel;
  await mkdir(dirname(pad), { recursive: true });
  if (plaatshouder) {
    if (await access(pad).then(() => true, () => false)) continue;
    const logo = doel.includes('logo');
    await sharp({ create: { width: logo ? 400 : 1600, height: logo ? (doel.includes('embleem') ? 400 : 90) : 1200, channels: 3, background: '#d5d0c8' } })
      [doel.endsWith('.png') ? 'png' : 'jpeg']().toFile(pad);
    continue;
  }
  const res = await fetch(`https://de-stamtafel.be/wp-content/uploads/${bron}`, { headers: { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/130 Safari/537.36' } });
  if (!res.ok || !/^image\//.test(res.headers.get('content-type') ?? '')) { console.error(`FOUT ${res.status} ${bron}`); fout++; continue; }
  const beeld = sharp(Buffer.from(await res.arrayBuffer())).rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true });
  await (doel.endsWith('.png') ? beeld.png() : beeld.jpeg({ quality: 85 })).toFile(pad);
  console.log('ok', doel);
}
if (fout) process.exitCode = 1;
