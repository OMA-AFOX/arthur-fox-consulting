import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/arthur-fox-consulting/',
  plugins: [react()],
});
