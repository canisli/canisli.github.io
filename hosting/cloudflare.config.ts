import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
  worker: {
    name: "canis-li-site",
    entrypoint: "./worker.js",
    compatibilityDate: "2026-12-01",
    workersDev: false,
    previewUrls: false,
    triggers: ["canis.li/*", "www.canis.li/*"].map(pattern =>
      triggers.fetch({ pattern, zone: "canis.li" })
    ),
    assets: { htmlHandling: "none" },
    env: {
      ASSETS: bindings.assets(),
      COURSES: bindings.r2({ name: "canis-li-site" })
    }
  }
});
