// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  // astro-icon resuelve los iconos de Iconify en tiempo de build e inserta
  // solo los que se usan. Sin JavaScript de cliente y sin peticiones extra.
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()],
  },
});
