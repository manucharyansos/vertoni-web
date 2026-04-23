<script setup lang="ts">
import HomeBanner from '~/components/home/HomeBanner.vue'
import HomeCategoryShowcase from '~/components/home/HomeCategoryShowcase.vue'
import HomeHighlights from '~/components/home/HomeHighlights.vue'
import HomeEditorialSections from '~/components/home/HomeEditorialSections.vue'
import HomeCustomOrderCta from '~/components/home/HomeCustomOrderCta.vue'
import type { Banner, Category, HomeSection, Product } from '~/types'

const api = useApi()
const locale = useLocaleState()

const { data: homepageResponse, pending, refresh } = await useAsyncData(
  () => `homepage-${locale.value}`,
  () => api('/homepage', { query: { locale: locale.value } }),
  { watch: [locale] },
)

watch(locale, async () => {
  await refresh()
})

const pick = <T,>(key: string): T[] => {
  const value: any = homepageResponse.value || {}
  const list = value?.[key]
  if (Array.isArray(list)) return list as T[]
  if (Array.isArray(list?.data)) return list.data as T[]
  return []
}

const banners = computed(() => pick<Banner>('banners'))
const categories = computed(() => pick<Category>('categories'))
const products = computed(() => pick<Product>('products'))
const sections = computed(() => pick<HomeSection>('sections'))
</script>

<template>
  <main class="min-h-screen bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]">
    <HomeBanner :banners="banners" />
    <HomeCategoryShowcase :categories="categories" />
    <HomeHighlights :products="products" :pending="pending" />
    <HomeEditorialSections :sections="sections" />
    <HomeCustomOrderCta :products="products" />
  </main>
</template>
