<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation } from "swiper/modules";
import ProductCard from "~/components/product/ProductCard.vue";

import "swiper/css";
import "swiper/css/navigation";

defineProps<{
  title?: string;
  products: Array<any>;
}>();

const { t } = useI18n();
const modules = [Navigation];
</script>

<template>
  <section
    class="border-t pt-10 md:pt-14"
    :style="{ borderColor: 'var(--vt-line)' }"
  >
    <div class="mb-6 flex items-end justify-between gap-4 md:mb-8">
      <div>
        <p
          class="text-[11px] uppercase tracking-[0.24em]"
          :style="{ color: 'var(--vt-muted)' }"
        >
          {{ t("common.relatedSelection") }}
        </p>

        <h2
          class="mt-2 luxury-serif text-[28px] leading-none md:text-[38px]"
          :style="{ color: 'var(--vt-ivory)' }"
        >
          {{ title || t("common.relatedProducts") }}
        </h2>
      </div>
    </div>

    <div class="related-products-slider-wrap relative">
      <Swiper
        :modules="modules"
        :navigation="true"
        :space-between="18"
        :breakpoints="{
          0: { slidesPerView: 1.08 },
          540: { slidesPerView: 1.45 },
          768: { slidesPerView: 2.1 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }"
        class="related-products-swiper"
      >
        <SwiperSlide v-for="product in products" :key="product.id">
          <ProductCard :product="product" />
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<style scoped>
:deep(.related-products-swiper) {
  padding: 4px 2px 18px;
}

:deep(.swiper-button-prev),
:deep(.swiper-button-next) {
  width: 42px;
  height: 42px;
  border-radius: 9999px;
  background: color-mix(
    in srgb,
    var(--vt-surface-elevated) 92%,
    transparent 8%
  );
  border: 1px solid var(--vt-line);
  color: var(--vt-ivory);
  box-shadow: none;
  transition: all 0.25s ease;
}

:deep(.swiper-button-prev:hover),
:deep(.swiper-button-next:hover) {
  background: var(--vt-ivory);
  color: var(--vt-bg);
  border-color: var(--vt-ivory);
}

:deep(.swiper-button-prev::after),
:deep(.swiper-button-next::after) {
  font-size: 12px;
  font-weight: 700;
}

:deep(.swiper-button-disabled) {
  opacity: 0.28;
}

:deep(.swiper-button-prev) {
  left: 8px;
}

:deep(.swiper-button-next) {
  right: 8px;
}
</style>
