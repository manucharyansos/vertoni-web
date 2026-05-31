<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

defineProps<{
  categories: Array<{
    id: number;
    name: string;
    slug: string;
    image?: string | null;
  }>;
  activeCategoryId: number | null;
}>();

const { t } = useI18n();
const emit = defineEmits<{
  select: [id: number | null];
}>();

const modules = [Navigation];
</script>

<template>
  <section class="space-y-6">
    <div
      class="flex items-center justify-between gap-4 border-b pb-4"
      :style="{ borderColor: 'var(--vt-line)' }"
    >
      <div>
        <div
          class="text-[10px] uppercase tracking-[0.34em]"
          :style="{ color: 'var(--vt-muted)' }"
        >
          {{ t("common.collections") }}
        </div>
        <h2
          class="mt-3 luxury-serif text-3xl md:text-4xl"
          :style="{ color: 'var(--vt-ivory)' }"
        >
          {{ t("nav.categories") }}
        </h2>
      </div>
    </div>

    <div class="relative">
      <Swiper
        :modules="modules"
        :navigation="true"
        :space-between="18"
        :breakpoints="{
          0: { slidesPerView: 1.1 },
          480: { slidesPerView: 1.35 },
          640: { slidesPerView: 1.8 },
          768: { slidesPerView: 2.4 },
          1024: { slidesPerView: 3.15 },
          1280: { slidesPerView: 4 },
        }"
        class="category-swiper"
      >
        <SwiperSlide>
          <div
            class="group relative h-full min-h-[360px] w-full cursor-pointer overflow-hidden border text-left transition duration-300 hover:-translate-y-1"
            :style="{
              backgroundColor: 'var(--vt-surface)',
              borderColor:
                activeCategoryId === null ? 'var(--vt-gold)' : 'var(--vt-line)',
            }"
            @click="emit('select', null)"
          >
            <div
              class="absolute inset-0 bg-[linear-gradient(135deg,#ccb08b_0%,#8f7247_100%)]"
            />
            <div
              class="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_0%,rgba(0,0,0,0.25)_100%)]"
            />
            <div
              class="relative flex h-full flex-col justify-end p-6 text-white"
            >
              <div
                class="mb-3 text-[10px] uppercase tracking-[0.32em] text-white/80"
              >
                {{ t("common.all") }}
              </div>
              <p class="luxury-serif text-3xl">{{ t("common.all") }}</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide v-for="category in categories" :key="category.id">
          <div
            class="group relative h-full min-h-[360px] w-full cursor-pointer overflow-hidden border text-left transition duration-300 hover:-translate-y-1"
            :style="{
              backgroundColor: 'var(--vt-surface)',
              borderColor:
                activeCategoryId === category.id
                  ? 'var(--vt-gold)'
                  : 'var(--vt-line)',
            }"
            @click="emit('select', category.id)"
          >
            <div
              class="absolute inset-0"
              :style="{ backgroundColor: 'var(--vt-soft)' }"
            >
              <img
                v-if="category.image"
                :src="category.image"
                :alt="category.name"
                class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <div
              class="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06)_0%,rgba(0,0,0,0.5)_100%)]"
            />

            <div class="relative flex h-full flex-col justify-end p-6">
              <div
                class="mb-3 text-[10px] uppercase tracking-[0.32em] text-white/72"
              >
                {{ t("common.collections") }}
              </div>
              <p class="line-clamp-2 luxury-serif text-3xl text-white">
                {{ category.name }}
              </p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<style scoped>
:deep(.category-swiper) {
  padding: 2px 2px 14px;
}

:deep(.swiper-button-prev),
:deep(.swiper-button-next) {
  width: 46px;
  height: 46px;
  background: color-mix(
    in srgb,
    var(--vt-surface-elevated) 92%,
    transparent 8%
  );
  color: var(--vt-ivory);
  transition: 0.25s ease;
  border: 1px solid var(--vt-line);
}

:deep(.swiper-button-prev:hover),
:deep(.swiper-button-next:hover) {
  transform: scale(1.04);
  background: var(--vt-ivory);
  color: var(--vt-bg);
}

:deep(.swiper-button-prev::after),
:deep(.swiper-button-next::after) {
  font-size: 13px;
  font-weight: 800;
}

:deep(.swiper-button-disabled) {
  opacity: 0.35;
}
</style>
