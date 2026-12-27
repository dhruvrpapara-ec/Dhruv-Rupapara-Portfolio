import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isStaticTarget = process.env.RENDER === "true" || process.env.STATIC_BUILD === "true";

export default defineConfig({
  cloudflare: isStaticTarget ? false : undefined,
  tanstackStart: isStaticTarget
    ? {
        spa: {
          enabled: true,
        },
      }
    : {
        server: {
          entry: "server",
        },
      },
});
