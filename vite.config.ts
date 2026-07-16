import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import path from 'node:path';

// https://vitejs.dev/config/
// Set SINGLE_FILE=1 to bundle the whole app into one self-contained index.html
// (openable directly via file://). Normal builds stay multi-file for hosting.
const singleFile = process.env.SINGLE_FILE === '1';

export default defineConfig({
  base: singleFile ? './' : '/',
  plugins: [react(), ...(singleFile ? [viteSingleFile()] : [])],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
  preview: {
    port: 4173,
    host: true,
  },
});
