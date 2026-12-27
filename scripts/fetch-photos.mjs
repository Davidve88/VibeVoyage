// Downloads any photo that is listed in a place or dish JSON but missing from src/assets/<places|dishes>/<city>/.
// Runs before every build and never fails it: a missing photo just means the card shows without one.
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const COMMONS = process.env.COMMONS_URL ?? 'https://commons.wikimedia.org';
const UA = 'VibeVoyage/1.0 (https://github.com/Davidve88/VibeVoyage)';

for (const kind of ['places', 'dishes']) {
  const SRC = join('src/content', kind);
  const PHOTOS = join('src/assets', kind);
  for (const city of await readdir(SRC)) {
    for (const f of (await readdir(join(SRC, city))).filter((n) => n.endsWith('.json'))) {
      const { photo } = JSON.parse(await readFile(join(SRC, city, f), 'utf8'));
      if (!photo) continue;
      const out = join(PHOTOS, city, photo.file);
      if (await stat(out).catch(() => null)) continue;
      const name = photo.sourceUrl.split('/wiki/File:')[1];
      try {
        const res = await fetch(`${COMMONS}/wiki/Special:FilePath/${name}?width=1280`, {
          headers: { 'User-Agent': UA },
          signal: AbortSignal.timeout(20000),
        });
        const type = res.headers.get('content-type') ?? '';
        if (!res.ok || !type.startsWith('image/jpeg')) throw new Error(`${res.status} ${type}`);
        await mkdir(join(PHOTOS, city), { recursive: true });
        await writeFile(out, Buffer.from(await res.arrayBuffer()));
        console.log(`photo: ${out}`);
      } catch (e) {
        console.warn(`photo missing, card will show without it: ${out} (${e.message})`);
      }
    }
  }
}
