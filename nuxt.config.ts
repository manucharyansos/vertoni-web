import tailwindcss from "@tailwindcss/vite";

const productionSiteUrl = "https://verthoni.com";
const productionApiBase = "https://backend.verthoni.com/api/v1";

const isDevCommand =
  process.env.NODE_ENV === "development" ||
  process.argv.some((arg) => ["dev", "nuxi dev", "nuxt dev"].includes(arg));

const isLoopbackUrl = (value?: string | null) =>
  /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:|\/|$)/i.test(
    String(value || "").trim(),
  );

const trimTrailingSlash = (value: string) => value.trim().replace(/\/+$/, "");

const publicSiteUrl = (() => {
  const fromEnv = process.env.NUXT_PUBLIC_SITE_URL;

  if (!fromEnv) return isDevCommand ? "http://localhost:3000" : productionSiteUrl;
  if (!isDevCommand && isLoopbackUrl(fromEnv)) return productionSiteUrl;

  return trimTrailingSlash(fromEnv);
})();

const publicApiBase = (() => {
  const fromEnv = process.env.NUXT_PUBLIC_API_BASE;

  if (!fromEnv) return isDevCommand ? "http://localhost:8000/api/v1" : productionApiBase;
  if (!isDevCommand && isLoopbackUrl(fromEnv)) return productionApiBase;

  const clean = trimTrailingSlash(fromEnv);
  if (clean.endsWith("/api/v1") || clean.endsWith("/api")) return clean;

  return `${clean}/api/v1`;
})();

export default defineNuxtConfig({
  srcDir: "app/",
  devtools: { enabled: true },

  css: ["~/assets/css/main.css"],

  modules: ["@pinia/nuxt", "@nuxtjs/i18n", "@vueuse/nuxt"],

  vite: {
    plugins: [tailwindcss()],
  },

  nitro: {
    preset: "static",
    prerender: {
      failOnError: false,
      crawlLinks: true,
      routes: ["/", "/shop", "/custom-order", "/contact", "/about", "/cart", "/wishlist"],
    },
  },

  runtimeConfig: {
    public: {
      // In production builds, loopback URLs are forcibly replaced. Do not let
      // localhost leak into canonical, Open Graph, or API URLs on verthoni.com.
      apiBase: publicApiBase,
      siteUrl: publicSiteUrl,
      analyticsEnabled: process.env.NUXT_PUBLIC_ANALYTICS_ENABLED !== "false",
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
