// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aeternum-2026.juarpla.workers.dev',
  vite: {
    optimizeDeps: { exclude: ['img-auto-parallax'] },
    plugins: [{
      name: 'precomputed-parallax-depth',
      enforce: 'pre',
      resolveId(id) {
        // All parallax images provide src-depth, so the browser can skip inference.
        if (id === 'onnxruntime-web/webgpu') return '\0precomputed-parallax-depth';
      },
      load(id) {
        if (id === '\0precomputed-parallax-depth') {
          return 'throw new Error("Provide a precomputed depth map with src-depth.");';
        }
      },
      transform(code, id) {
        if (id.includes('/img-auto-parallax/dist/models-')) {
          // Keep the wider group portraits sharp when zoomed in during the sweep.
          const source = 'const MAX_COLOUR_SIDE = 2048;';
          if (code.includes(source)) return code.replace(source, 'const MAX_COLOUR_SIDE = 4096;');
        }
      },
    }],
  },
});
