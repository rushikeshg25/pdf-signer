import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [tailwindcss()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    outDir: '../internal/demo/web', emptyOutDir: false,
    lib: { entry: fileURLToPath(new URL('./src/main.tsx', import.meta.url)), formats: ['es'], fileName: () => 'app.js', cssFileName: 'app' },
    sourcemap: false, minify: true,
    rolldownOptions: {
      output: { inlineDynamicImports: true },
      onwarn(warning, warn) {
        if (warning.code !== 'MODULE_LEVEL_DIRECTIVE') warn(warning);
      },
    },
  },
});
