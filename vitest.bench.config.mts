import codspeedPlugin from "@codspeed/vitest-plugin";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [codspeedPlugin()],
  resolve: {
    alias: [
      // Measure the built bundle, as consumers run it. Vite's module runner turns
      // every cross-module import in the source into a getter call, which would
      // weigh on the hot loops being measured.
      {
        find: /^@super-calendar\/core\/vanilla$/,
        replacement: fileURLToPath(new URL("./packages/core/dist/vanilla.mjs", import.meta.url)),
      },
    ],
  },
  test: {
    name: "core-bench",
    environment: "node",
    include: [],
    // Pin the zone so local-time date math is the same on every machine.
    env: { TZ: "UTC" },
    benchmark: { include: ["packages/core/bench/**/*.bench.ts"] },
  },
});
