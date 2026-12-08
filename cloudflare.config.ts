import { bindings, defineConfig, defineWorker, triggers } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "clone-tabnews",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-08",
    domains: ["clone-tabnews.build-an.app"],
    previewUrls: true,
    triggers: [
      triggers.fetch({
        pattern: "clone-tabnews.build-an.app/*",
        zone: "build-an.app",
      }),
    ],
    observability: {
      enabled: true,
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
    },
  }),
});
