<script setup lang="ts">
import type { Product } from "~/types";

const props = defineProps<{
  products?: Product[];
}>();

const { t } = useI18n();
const localePath = useLocalePath();

const visualProducts = computed(() =>
  (props.products || [])
    .filter((product) => product.main_image || product.default_image)
    .slice(0, 2),
);

const heroImage = computed(
  () =>
    visualProducts.value[0]?.main_image ||
    visualProducts.value[0]?.default_image ||
    "/images/home/hero-main.jpg",
);
</script>

<template>
  <section
    class="border-t border-[color:var(--vt-line)] bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]"
  >
    <div
      class="mx-auto grid w-[calc(100%-32px)] max-w-[1540px] bg-[color:var(--vt-bg)] py-8 sm:w-[calc(100%-48px)] lg:min-h-[78vh] lg:w-[calc(100%-96px)] lg:grid-cols-[0.96fr_1.04fr] lg:py-11 xl:py-12 2xl:max-w-[1560px]"
    >
      <NuxtLink
        :to="localePath('/custom-order')"
        class="group relative min-h-[58vh] overflow-hidden bg-[color:var(--vt-surface-soft)] lg:min-h-[74vh]"
      >
        <img
          :src="heroImage"
          :alt="t('cta.title')"
          class="absolute inset-0 h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.02]"
        />
      </NuxtLink>

      <aside
        class="flex min-h-[44vh] items-center justify-center bg-[color:var(--vt-bg)] px-4 py-12 text-center sm:px-10 lg:min-h-[74vh] lg:px-14 xl:px-20"
      >
        <div class="mx-auto max-w-[590px]">
          <div
            class="mb-5 text-[11px] uppercase tracking-[0.28em] text-[color:var(--vt-muted)]"
          >
            {{ t("cta.eyebrow") }}
          </div>

          <h2
            class="inline bg-[color:var(--vt-surface-soft)] box-decoration-clone px-2 text-[27px] font-light leading-[1.25] tracking-[0.08em] text-[color:var(--vt-ivory)] md:text-[31px]"
          >
            {{ t("cta.title") }}
          </h2>

          <p
            class="mx-auto mt-7 max-w-[560px] text-[16px] font-light leading-[1.9] tracking-[0.035em] text-[color:var(--vt-muted)] md:text-[18px]"
          >
            {{ t("cta.text") }}
          </p>

          <NuxtLink
            :to="localePath('/custom-order')"
            class="mt-8 inline-flex border-b border-[color:var(--vt-line-strong)] pb-1 text-[15px] font-light tracking-[0.05em] text-[color:var(--vt-ivory)] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)]"
          >
            {{ t("cta.primary") }}
          </NuxtLink>
        </div>
      </aside>
    </div>
  </section>
</template>
