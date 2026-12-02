// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Site 100% estático; só as rotas de login do painel (/api/auth e /api/callback) rodam como função na Vercel.
export default defineConfig({
  // Troque pela URL final do site (domínio próprio ou *.vercel.app) – usada no feed do Meta e no Open Graph.
  site: process.env.SITE_URL || 'https://germino-imoveis.vercel.app',
  adapter: vercel(),
});
