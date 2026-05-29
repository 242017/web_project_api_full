import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';
import { fileURLToPath } from 'url';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
  resolve: {
  alias: {
    '@assets': path.resolve(dirname, 'src/assets'),
    '@contexts': path.resolve(dirname, 'src/contexts'),
    '@utils': path.resolve(dirname, 'src/utils'),
  },
},
});
