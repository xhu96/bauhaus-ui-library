import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { resolve as resolvePath } from 'node:path'

// In development Storybook has its own Vite server. Preserve the docs query
// instead of letting the SPA fallback silently reopen the home page.
function linkLocalStorybook(server: ViteDevServer | PreviewServer) {
  server.middlewares.use('/storybook', (request, response) => {
    const { search } = new URL(request.url ?? '/', 'http://localhost')
    response.writeHead(302, { Location: 'http://localhost:6006/' + search })
    response.end()
  })
}

// Dev / demo-site config. For the publishable library build see vite.lib.config.ts.
// Relative base in production so the showcase works under the GitHub Pages subpath.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  plugins: [
    react(),
    {
      name: 'local-storybook',
      configureServer: linkLocalStorybook,
      configurePreviewServer: linkLocalStorybook,
    },
  ],
  build: {
    outDir: 'dist-site',
    rollupOptions: {
      input: {
        main: resolvePath(fileURLToPath(new URL('.', import.meta.url)), 'index.html'),
        bau: resolvePath(fileURLToPath(new URL('.', import.meta.url)), 'bau/index.html'),
        settings: resolvePath(fileURLToPath(new URL('.', import.meta.url)), 'examples/settings/index.html'),
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
