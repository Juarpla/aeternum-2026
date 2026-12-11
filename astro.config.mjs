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
          // Depth maps are supplied with every image. Do not emit inference models.
          return code.replace(/new URL\("\.\.\/models\/[^"\n]+\.onnx", import\.meta\.url\)/g, '""');
        }
      },
    }],
  },
});
