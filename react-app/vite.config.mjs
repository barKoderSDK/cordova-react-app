// Vite in place of Create React App (deprecated since February 2025). Cordova loads the app from files, so paths are
// relative (base './'); the build stays in build/, which the README copies into Cordova's www/.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'build' },
  server: { port: 3000 },
});
