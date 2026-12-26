import { defineConfig } from "cf/config";

export default defineConfig(() => ({
  worker: {
    name: "sellix-storefront",
    compatibilityDate: "2026-12-01",
  },
}));
