// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { permanentRedirects } from "./src/i18n/routes";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://www.masjidhamza.cat",
  redirects: permanentRedirects,
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/+$/, "") || "/";
        return !Object.keys(permanentRedirects).some(
          (redirectPath) => redirectPath.replace(/\/+$/, "") === pathname,
        );
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    // Idioma predeterminado
    defaultLocale: "ca",
    // Idiomas disponibles
    locales: ["ca", "es", "ar"],
    // Configuración de rutas
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
