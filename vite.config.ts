import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: { main: 'index.html', experiments: 'experiments/index.html', splitTest: 'homepage-split-test/index.html', splitTestV1: 'homepage-split-test/v1/index.html', splitTestV1_1: 'homepage-split-test/v1.1/index.html' },
    },
  },
});
