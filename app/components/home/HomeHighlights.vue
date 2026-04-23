<script setup lang="ts">
import type { Product } from '~/types'
import ProductCard from '~/components/product/ProductCard.vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps<{
  products: Product[]
  pending?: boolean
}>()

const { t } = useI18n()
const slider = ref<HTMLElement | null>(null)
const showSliderControls = computed(() => props.products.length > 4)

const scrollProducts = (direction: 'left' | 'right') => {
  const element = slider.value
  if (!element) return
  element.scrollBy({ left: direction === 'right' ? element.clientWidth : -element.clientWidth, behavior: 'smooth' })
}
</script>

<template>
  <section class="border-t border-[color:var(--vt-line)] bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]">
    <div class="py-8 sm:py-10">
      <h2 class="text-center text-[29px] font-light leading-none tracking-[0.1em] text-[color:var(--vt-ivory)] sm:text-[34px]">
        {{ t('homePage.highlightsEyebrow') }}
      </h2>

      <div v-if="pending" class="mx-auto mt-9 max-w-[520px] border border-[color:var(--vt-line)] p-10 text-center text-xs uppercase tracking-[0.22em] text-[color:var(--vt-muted)]">
        {{ t('common.loading') }}
      </div>

      <div v-else-if="products.length" class="relative mt-8 overflow-hidden">
        <button
          v-if="showSliderControls"
          type="button"
          class="absolute left-3 top-[39%] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[color:var(--vt-surface)] text-[color:var(--vt-ivory)] shadow-[var(--vt-shadow-soft)] backdrop-blur transition hover:bg-[color:var(--vt-surface-elevated)] lg:left-5"
          aria-label="Previous products"
          @click="scrollProducts('left')"
        >
          <ChevronLeft class="h-5 w-5" />
        </button>

        <div
          ref="slider"
          class="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div
            v-for="product in products.slice(0, 12)"
            :key="product.id"
            class="min-w-[86vw] snap-start sm:min-w-[48vw] lg:min-w-[calc((100vw-60px)/4)]"
          >
            <ProductCard :product="product" context="home" />
          </div>
        </div>

        <button
          v-if="showSliderControls"
          type="button"
          class="absolute right-3 top-[39%] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[color:var(--vt-surface)] text-[color:var(--vt-ivory)] shadow-[var(--vt-shadow-soft)] backdrop-blur transition hover:bg-[color:var(--vt-surface-elevated)] lg:right-5"
          aria-label="Next products"
          @click="scrollProducts('right')"
        >
          <ChevronRight class="h-5 w-5" />
        </button>
      </div>

      <div v-else class="mx-auto mt-9 max-w-[520px] border border-dashed border-[color:var(--vt-line)] p-10 text-center text-xs uppercase tracking-[0.22em] text-[color:var(--vt-muted)]">
        {{ t('common.noProducts') }}
      </div>
    </div>
  </section>
</template>
