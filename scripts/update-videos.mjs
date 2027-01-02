// Saves the newest videos from the YouTube channel for the "Latest videos" section.
// GitHub runs this once a week: see .github/workflows/update-videos.yml.
// If YouTube does not answer properly it stops with an error and changes nothing.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';

const CHANNEL = 'UCxVnLNkd4kKK_A-ky4kt_6A';
const FEED = process.env.FEED_URL ?? `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL}`;
const THUMBS = process.env.THUMB_URL ?? 'https://i.ytimg.com/vi';
const SHOW = 3;
const DATA = new URL('../src/data/latest.json', import.meta.url);
const IMAGES = new URL('../src/assets/latest/', import.meta.url);

async function get(url, tries = 4) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      if (res.ok) return res;
      throw new Error(`${url} answered ${res.status}`);
    } catch (error) {
      if (i === tries) throw error;
      await new Promise((done) => setTimeout(done, i * 2000));
    }
  }
}

const names = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const decode = (text) =>
  text.replace(/&(?:#x([\da-f]+)|#(\d+)|(amp|lt|gt|quot|apos));/gi, (_, hex, dec, name) =>
    name ? names[name.toLowerCase()] : String.fromCodePoint(hex ? parseInt(hex, 16) : Number(dec)));

const xml = await (await get(FEED)).text();
const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
  .map(([, entry]) => ({
    id: entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1],
    title: decode(entry.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '').trim(),
    date: entry.match(/<published>(\d{4}-\d{2}-\d{2})/)?.[1],
    short: /<link[^>]+href="[^"]*\/shorts\//.test(entry),
  }))
  .filter((video) => video.id && video.title && video.date && !video.short)
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, SHOW)
  .map(({ id, title, date }) => ({ id, title, date }));

if (videos.length === 0) throw new Error('No videos found in the YouTube feed. Nothing was changed.');

// Get every picture first, so a failed download leaves the site as it was.
await mkdir(IMAGES, { recursive: true });
const saved = await readdir(IMAGES);
const pictures = new Map();
for (const { id } of videos) {
  if (saved.includes(`${id}.jpg`)) continue;
  // Not every video has the large picture.
  const res = await get(`${THUMBS}/${id}/maxresdefault.jpg`, 1).catch(() => get(`${THUMBS}/${id}/hqdefault.jpg`));
  pictures.set(id, Buffer.from(await res.arrayBuffer()));
}

for (const [id, picture] of pictures) await writeFile(new URL(`${id}.jpg`, IMAGES), picture);
const text = `${JSON.stringify(videos, null, 2)}\n`;
if (text !== (await readFile(DATA, 'utf8').catch(() => ''))) await writeFile(DATA, text);
for (const file of saved) {
  if (file.endsWith('.jpg') && !videos.some(({ id }) => file === `${id}.jpg`)) await rm(new URL(file, IMAGES));
}
for (const { date, title } of videos) console.log(date, title);
