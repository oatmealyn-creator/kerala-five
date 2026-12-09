import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://malabar-atlas.pages.dev",
  output: "static",
  integrations: [react()]
});
