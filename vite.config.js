import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // SAM source is displayed via Function.toString(), so keep it readable in builds
  build: { minify: false }
});
