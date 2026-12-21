import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// Os protótipos (poc/*.html) só entram no build dos previews da Vercel.
// Em produção (VERCEL_ENV=production) e no build local eles ficam de fora.
const withPoc = process.env.VERCEL_ENV === 'preview' || process.env.BUILD_POC === '1';
const html = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      ...(withPoc && {
        input: {
          main: html('./index.html'),
          motion: html('./poc/motion.html'),
          direcaoA: html('./poc/direcao-a.html'),
          direcaoC: html('./poc/direcao-c.html'),
          motionLab: html('./poc/motion-lab.html'),
        },
      }),
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            },
            {
              name: 'gsap-vendor',
              test: /node_modules[\\/]gsap[\\/]/,
            },
            {
              name: 'i18n-vendor',
              test: /node_modules[\\/](i18next|react-i18next)[\\/]/,
            },
            {
              name: 'icons-vendor',
              test: /node_modules[\\/]react-icons[\\/]/,
            },
          ],
        },
      },
    },
  },
});
