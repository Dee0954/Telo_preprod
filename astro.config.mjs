// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import netlify from "@astrojs/netlify"; 
import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";
import keystatic from "@keystatic/astro";
import svelte from "@astrojs/svelte";
import svgr from "vite-plugin-svgr";

// https://astro.build/config

export default defineConfig({
  // The `site` property specifies the base URL for your site.
  site: "https://telomereconsulting.io/",
  prefetch: true,
  trailingSlash: "never",
  experimental: {
    clientPrerender: true,
  },
  integrations: [
    react(),
    markdoc(),
    ...(process.env.SKIP_KEYSTATIC ? [] : [keystatic()]),
    svelte(),
  ],
  vite: {
    plugins: [
      tailwindcss(),
      svgr(),
    ],
  },
  output: "static", //"server for SSR - static if no SSR"
  adapter: netlify(),
});
