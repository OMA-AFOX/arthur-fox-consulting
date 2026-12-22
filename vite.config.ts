import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/arthur-fox-consulting/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: { main: 'index.html', experiments: 'experiments/index.html' },
    },
  },
});
