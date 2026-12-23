import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: { main: 'index.html', experiments: 'experiments/index.html', compare: 'compare/index.html', compareNew: 'compare/new/index.html', compareLatest: 'compare/latest/index.html' },
    },
  },
});
