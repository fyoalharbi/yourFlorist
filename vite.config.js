import { defineConfig } from 'vite';

// base './' keeps every asset path relative, so the same build works on
// yourflourist.sudf.dev and on fyoalharbi.github.io/yourFlorist/
export default defineConfig({
  base: './',
});
