import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://hunhonn.github.io",
  base: "/portfolio-website",
  integrations: [tailwind()],
});
