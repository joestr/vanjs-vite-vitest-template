import { fileURLToPath } from "node:url";
import { mergeConfig, defineConfig } from 'vitest/config'
import viteConfig from "./vite.config.ts";
import { playwright } from '@vitest/browser-playwright'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      root: fileURLToPath(new URL("./", import.meta.url)),
      browser: {
        provider: playwright(),
        enabled: true,
        // at least one instance is required
        instances: [{ browser: "chromium" }],
        headless: false,
      },
    }
  })
);
