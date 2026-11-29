import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5173,
    host: '0.0.0.0',
    open: true,
  },
  publicDir: 'assets',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        about: 'about.html',
        technology: 'technology.html',
        waste2watts: 'waste2watts.html',
        research: 'research.html',
        contact: 'contact.html',
      },
    },
  },
});
