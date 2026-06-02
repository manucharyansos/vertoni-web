<script setup lang="ts">
import HomeBanner from '~/components/home/HomeBanner.vue'
import HomeCategoryShowcase from '~/components/home/HomeCategoryShowcase.vue'
import HomeHighlights from '~/components/home/HomeHighlights.vue'
import HomeEditorialSections from '~/components/home/HomeEditorialSections.vue'
import PageSkeleton from '~/components/ui/PageSkeleton.vue'
import type { Banner, Category, HomeSection, Product } from '~/types'

const api = useApi()
const locale = useLocaleState()

const {
  data: homepageResponse,
  pending,
  refresh
} = await useAsyncData(
  () => `homepage-${locale.value}`,
  () => api('/homepage', { query: { locale: locale.value } }),
  { watch: [locale], lazy: true, dedupe: "defer" }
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
const isInitialLoading = computed(() => pending.value && !homepageResponse.value)
</script>

<template>
  <div class="min-h-screen bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]">
    <PageSkeleton v-if="isInitialLoading" type="home" />
    <template v-else>
      <HomeBanner :banners="banners" />
      <HomeCategoryShowcase :categories="categories" />
      <HomeHighlights :products="products" :pending="pending" />
      <HomeEditorialSections :sections="sections" />
    </template>
  </div>
</template>
