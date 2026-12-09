import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://kerala-five.oatmealyn.workers.dev",
  output: "static",
  integrations: [react()]
});
