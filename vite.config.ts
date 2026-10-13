import { defineConfig } from 'vite'
import { fileURLToPath, URL } from "url";

export default defineConfig({
  optimizeDeps: {
    rolldownOptions: {
      tsconfig: "tsconfig.vite.json"
    },
  },
  resolve: {
    alias: [{ find: "@/", replacement: fileURLToPath(new URL("./src", import.meta.url)) + "/" }],
  },
  build: {
    minify: "terser",
    terserOptions: {
      module: true,
      toplevel: true,
      compress: {
        passes: 1,
      },
      mangle: {
        properties: {
          regex: /^_.+/,
        },
      },
      format: {
        wrap_func_args: false,
      },
    },
  },
})
