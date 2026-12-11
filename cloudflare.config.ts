import { bindings, defineConfig, defineWorker } from "cf/config";

const preview = process.env.GRM_PREVIEW === "1";

export default defineConfig({
  worker: defineWorker({
    name: preview ? "grmatl-preview" : "grmatl-web",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-10",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({ id: preview ? "f58f0ab8-aad1-46df-93e0-88c90cd91c40" : "b42776ac-4553-4ab4-bfcb-cdd029bc85b9" }),
      DATA_BACKEND: bindings.text("d1"),
      AUTH_BACKEND: bindings.text("d1"),
      BETTER_AUTH_URL: bindings.text(preview ? "https://grmatl-preview.grmmedia16.workers.dev" : "https://www.grmatl.org"),
      BETTER_AUTH_SECRET: bindings.secret(),
      RESEND_API_KEY: bindings.secret(),
      RESEND_FROM_EMAIL: bindings.secret(),
      YOUTUBE_API_KEY: bindings.secret(),
    },
  }),
});
