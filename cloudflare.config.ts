import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "hiyu-studio",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-07",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
      logs: {
        enabled: true,
      },
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      KEYSTATIC_GITHUB_CLIENT_ID: bindings.secret(),
      KEYSTATIC_GITHUB_CLIENT_SECRET: bindings.secret(),
      KEYSTATIC_SECRET: bindings.secret(),
      TURNSTILE_SECRET_KEY: bindings.secret(),
      TELEGRAM_BOT_TOKEN: bindings.secret(),
      TELEGRAM_CHAT_ID: bindings.secret(),
      GOOGLE_SHEETS_WEBHOOK_URL: bindings.secret(),
      GOOGLE_SHEETS_WEBHOOK_SECRET: bindings.secret(),
    },
  }),
});
