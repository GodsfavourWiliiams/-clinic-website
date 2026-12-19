import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { build } from 'vite';

const outDir = 'node_modules/.site-renderer';
await build({
  build: {
    ssr: 'src/entry-server.tsx',
    outDir,
    emptyOutDir: true,
    copyPublicDir: false,
    rolldownOptions: { output: { entryFileNames: 'render.mjs' } },
  },
});
const { renderPage, SITE_LINKS, siteFiles, placeholder } = await import(
  '../' + outDir + '/render.mjs'
);
const template = await readFile('dist/index.html', 'utf8');
const files = await siteFiles();
for (const { href } of SITE_LINKS) {
  const html = renderPage(template, href);
  if (!html.includes('property="og:image"') || !html.includes('<h1')) {
    throw new Error('Missing metadata or rendered content on ' + href);
  }
  files.set(href + 'index.html', html);
}
for (const [path, data] of files) {
  const target = join('dist', path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, data);
}
console.log('Prerendered', SITE_LINKS.length, 'pages with social cards and a sitemap.');
if (placeholder) console.warn('Demo URL in use. Set VITE_SITE_URL to enable indexing.');
