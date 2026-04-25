import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  srcDir: 'app/',
  devtools: { enabled: true },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        { name: 'theme-color', content: '#100d0a' },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  modules: ['@pinia/nuxt', '@nuxtjs/i18n', '@vueuse/nuxt'],

  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    public: {
      // Production for verthoni.com. Override with .env.local while working locally.
      // Local example: NUXT_PUBLIC_API_BASE=http://127.0.0.1:8000/api/v1
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://api.verthoni.com/api',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://verthoni.com',
    },
  },

  i18n: {
  defaultLocale: 'hy',
  strategy: 'prefix_except_default',
  locales: [
    { code: 'hy', name: 'Հայերեն', file: 'hy.json' },
    { code: 'ru', name: 'Русский', file: 'ru.json' },
    { code: 'en', name: 'English', file: 'en.json' },
  ],
  langDir: 'locales',
  detectBrowserLanguage: false,
},

  compatibilityDate: '2025-03-01',
})