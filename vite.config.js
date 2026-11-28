import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const rx = file => fileURLToPath(new URL(`./src/radiografia/${file}`, import.meta.url));

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: { port: 5173 },
  // La Radiografía (y Astryx) se carga aparte en el navegador; el prerender la importa directo
  resolve: { alias: { '@radiografia-page': rx(isSsrBuild ? 'page.server.jsx' : 'page.jsx') } },
}));
