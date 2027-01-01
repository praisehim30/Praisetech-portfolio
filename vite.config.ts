import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base is "/" for Netlify / Cloudflare Pages / a custom domain (site at root).
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
});
