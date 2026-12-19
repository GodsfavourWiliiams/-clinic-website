import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function previewPages(): Plugin {
  return {
    name: 'preview-pages',
    apply: 'serve',
    async transformIndexHtml(html, context) {
      if (!context.server) return html;
      const { renderPage } = await context.server.ssrLoadModule('/src/entry-server.tsx');
      const path = (context.originalUrl || context.path).split('?')[0];
      return renderPage(html, path);
    },
    configureServer(server) {
      let files: Promise<Map<string, string | Buffer>> | undefined;
      const types: Record<string, string> = {
        jpg: 'image/jpeg',
        png: 'image/png',
        xml: 'application/xml',
        txt: 'text/plain',
        webmanifest: 'application/manifest+json',
      };
      server.watcher.on('change', () => {
        files = undefined;
      });
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0] || '';
        const type = types[path.split('.').at(-1) || ''];
        if (!type || path.startsWith('/src/')) return next();
        try {
          files ??= server
            .ssrLoadModule('/scripts/site-files.ts')
            .then(({ siteFiles }) => siteFiles());
          const file = (await files).get(path);
          if (file === undefined) return next();
          res.setHeader('Content-Type', type);
          res.end(file);
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), previewPages()],
});
