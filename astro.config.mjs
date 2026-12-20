// @ts-check
import { defineConfig } from "astro/config";
import { permanentRedirects } from "./src/i18n/routes";

import tailwindcss from "@tailwindcss/vite";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://www.masjidhamza.cat",
  redirects: permanentRedirects,

  vite: {
    plugins: [tailwindcss()],
  },

  i18n: {
    // Idioma predeterminado
    defaultLocale: "ca",
    // Idiomas disponibles
    locales: ["ca", "es", "ar"],
    // Configuración de rutas
    routing: "manual",
  },

  adapter: vercel(),
});
