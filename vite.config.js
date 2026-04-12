import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        silenceDeprecations: ['import', 'global-builtin', 'legacy-js-api'],
      },
    },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        quiz: 'quiz.html',
        gallery: 'gallery.html',
      },
    },
  },
});
