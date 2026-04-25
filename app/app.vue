<script setup lang="ts">
import AppHeader from '~/components/layout/AppHeader.vue'
import AppFooter from '~/components/layout/AppFooter.vue'
import AppStyleSwitch from '~/components/layout/AppStyleSwitch.vue'

const { initTheme } = useTheme()
const route = useRoute()
const config = useRuntimeConfig()
const { locale } = useI18n()

const siteUrl = computed(() => String(config.public.siteUrl || 'https://verthoni.com').replace(/\/$/, ''))

const normalizedPath = computed(() => {
  const path = route.path.replace(/\/$/, '') || '/'
  return path
})

const canonicalUrl = computed(() => `${siteUrl.value}${normalizedPath.value === '/' ? '' : normalizedPath.value}`)

const isHomePage = computed(() => {
  return normalizedPath.value === '/' || normalizedPath.value === '/ru' || normalizedPath.value === '/en'
})

const seoTitle = computed(() => {
  if (locale.value === 'ru') {
    return 'Vertoni — изделия из кожи, сумки, обувь, кошельки'
  }

  if (locale.value === 'en') {
    return 'Vertoni — premium leather bags, shoes and wallets'
  }

  return 'Vertoni — կաշվե պայուսակներ, կոշիկներ և դրամապանակներ'
})

const seoDescription = computed(() => {
  if (locale.value === 'ru') {
    return 'Vertoni представляет премиальные изделия из кожи: сумки, обувь, кошельки и аксессуары из страуса, крокодила, питона и других материалов.'
  }

  if (locale.value === 'en') {
    return 'Vertoni creates premium leather bags, shoes, wallets and accessories from exotic materials including ostrich, crocodile and python leather.'
  }

  return 'Vertoni-ն ներկայացնում է պրեմիում կաշվե արտադրանք՝ պայուսակներ, կոշիկներ, դրամապանակներ և աքսեսուարներ ջայլամի, կոկորդիլոսի, պիտոնի և այլ կաշիներից։'
})

const seoKeywords = computed(() => [
  'Vertoni',
  'Վերտոնի',
  'Verthoni',
  'կաշի',
  'կաշվե պայուսակ',
  'կաշվե կոշիկ',
  'կաշվե դրամապանակ',
  'էկզոտիկ կաշի',
  'ջայլամ',
  'ջայլամի կաշի',
  'կոկորդիլոս',
  'կոկոռդիլոս',
  'կոկորդիլոսի կաշի',
  'պիտոն',
  'պիտոնի կաշի',
  'պայուսակ',
  'կոշիկ',
  'դրամապանակ',
  'կաշվե աքսեսուարներ',
  'կաշվե արտադրանք Հայաստան',
  'кожа',
  'кожаная сумка',
  'кожаная обувь',
  'кожаный кошелек',
  'страусиная кожа',
  'крокодиловая кожа',
  'кожа питона',
  'сумка',
  'обувь',
  'кошелек',
  'leather',
  'leather bag',
  'leather shoes',
  'leather wallet',
  'exotic leather',
  'ostrich leather',
  'crocodile leather',
  'python leather',
  'bags',
  'shoes',
  'wallets',
].join(', '))

const organizationJsonLd = computed(() => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Vertoni',
  url: siteUrl.value,
  logo: `${siteUrl.value}/images/vertoni-logo.png`,
  sameAs: [
    'https://www.instagram.com/vertoni.leather/',
    'https://www.facebook.com/Vertoni.Official',
  ],
}))

const webSiteJsonLd = computed(() => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Vertoni',
  url: siteUrl.value,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${siteUrl.value}/shop?search={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
}))

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  keywords: seoKeywords,
  ogType: 'website',
  ogSiteName: 'Vertoni',
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogUrl: canonicalUrl,
  ogImage: `${siteUrl.value}/images/vertoni-og.png`,
  twitterCard: 'summary_large_image',
  twitterTitle: seoTitle,
  twitterDescription: seoDescription,
  twitterImage: `${siteUrl.value}/images/vertoni-og.png`,
})

useHead({
  htmlAttrs: {
    lang: locale,
  },
  link: [
    { rel: 'canonical', href: canonicalUrl },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    { rel: 'alternate', hreflang: 'hy', href: `${siteUrl.value}/` },
    { rel: 'alternate', hreflang: 'ru', href: `${siteUrl.value}/ru` },
    { rel: 'alternate', hreflang: 'en', href: `${siteUrl.value}/en` },
    { rel: 'alternate', hreflang: 'x-default', href: `${siteUrl.value}/` },
  ],
  script: [
    { type: 'application/ld+json', innerHTML: organizationJsonLd },
    { type: 'application/ld+json', innerHTML: webSiteJsonLd },
  ],
})

onMounted(() => {
  initTheme()
})
</script>

<template>
  <div class="flex min-h-screen flex-col" :style="{ backgroundColor: 'var(--vt-bg)', color: 'var(--vt-ivory)' }">
    <AppHeader />

    <main class="flex-1" :class="isHomePage ? '' : 'pt-[76px] lg:pt-[122px]'">
      <NuxtPage />
    </main>

    <AppFooter />

    <AppStyleSwitch />
  </div>
</template>
