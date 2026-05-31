import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  srcDir: "app/",
  devtools: { enabled: true },

  css: ["~/assets/css/main.css"],

  modules: ["@pinia/nuxt", "@nuxtjs/i18n", "@vueuse/nuxt"],

  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    public: {
      // Production for verthoni.com. Override with .env.local while working locally.
      // Local example: NUXT_PUBLIC_API_BASE=http://127.0.0.1:8000/api/v1
      apiBase:
        process.env.NUXT_PUBLIC_API_BASE || "https://backend.verthoni.com/api/v1",
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || "https://verthoni.com",
    },
  },

  i18n: {
    defaultLocale: "hy",
    strategy: "prefix_except_default",
    locales: [
      { code: "hy", name: "Հայերեն", file: "hy.json" },
      { code: "ru", name: "Русский", file: "ru.json" },
      { code: "en", name: "English", file: "en.json" },
    ],
    langDir: "locales",
    detectBrowserLanguage: false,
  },

  compatibilityDate: "2025-03-01",
});
