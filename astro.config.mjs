// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  vite: {
    plugins: [{
      name: 'precomputed-parallax-depth',
      apply: 'build',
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
    }],
  },
});
