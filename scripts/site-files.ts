import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { readFile } from 'node:fs/promises';
import { SITE_LINKS, type PageKey } from '../src/data/navigation';
import { pageInfo } from '../src/data/page-info';
import { origin, siteName } from '../src/data/site';

async function shareCard(page: PageKey) {
  const { photo, headline } = pageInfo[page];
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 650, 630);
  gradient.addColorStop(0, '#f4fbfc');
  gradient.addColorStop(1, '#cee4ea');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1200, 630);

  const image = await loadImage(await readFile('src/assets/images/' + photo));
  const scale = Math.max(560 / image.width, 582 / image.height);
  const width = image.width * scale;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(616, 24, 560, 582, [116, 40, 40, 40]);
  ctx.clip();
  ctx.drawImage(image, 616 + (560 - width) * 0.5, 24, width, image.height * scale);
  ctx.restore();

  ctx.fillStyle = '#163e44';
  ctx.font = '800 36px Jakarta';
  ctx.fillText(siteName.toUpperCase(), 62, 93, 500);
  ctx.font = '700 74px Jakarta';
  headline.forEach((line, i) => ctx.fillText(line, 60, 263 + i * 87, 510));
  ctx.strokeStyle = '#77a6b3';
  ctx.lineWidth = 4;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(64, 542);
  for (const [x, y] of [
    [134, 542],
    [151, 524],
    [166, 562],
    [184, 500],
    [202, 542],
    [252, 542],
  ])
    ctx.lineTo(x, y);
  ctx.stroke();
  ctx.font = '700 24px Jakarta';
  ctx.fillText(new URL(origin).hostname, 274, 550, 300);
  return canvas.encode('jpeg', 90);
}

export async function siteFiles() {
  for (const weight of [700, 800]) {
    const font = `node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${weight}-normal.woff`;
    if (!GlobalFonts.registerFromPath(font, 'Jakarta')) throw new Error('Cannot load ' + font);
  }
  const files = new Map<string, Buffer | string>();
  const urls = SITE_LINKS.map(({ href }) => `  <url><loc>${origin}${href}</loc></url>`).join('\n');
  files.set('/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  files.set(
    '/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
  const icon = await loadImage(await readFile('public/favicon.svg'));
  for (const size of [180, 192, 512]) {
    const canvas = createCanvas(size, size);
    canvas.getContext('2d').drawImage(icon, 0, 0, size, size);
    files.set(
      size === 180 ? '/apple-touch-icon.png' : `/icon-${size}.png`,
      await canvas.encode('png')
    );
  }
  files.set(
    '/site.webmanifest',
    JSON.stringify(
      {
        name: siteName,
        short_name: siteName,
        start_url: '/',
        display: 'browser',
        theme_color: '#1a474e',
        background_color: '#f8fcfc',
        lang: 'en',
        icons: [192, 512].map((size) => ({
          src: `/icon-${size}.png`,
          sizes: `${size}x${size}`,
          type: 'image/png',
        })),
      },
      null,
      2
    )
  );
  for (const { page } of SITE_LINKS) files.set(`/social/${page}.jpg`, await shareCard(page));
  return files;
}
