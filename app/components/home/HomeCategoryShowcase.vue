<script setup lang="ts">
import type { Category } from "~/types";

const props = defineProps<{
  categories: Category[];
}>();

const localePath = useLocalePath();
const hoverIndex = ref<number | null>(null);

const categoryCards = computed(() => props.categories.slice(0, 4));
const gridClass = computed(() =>
  categoryCards.value.length === 4
    ? "md:grid-cols-2 xl:grid-cols-4"
    : "md:grid-cols-3",
);

const categoryTitle = (category: Category) =>
  category.home_title || category.menu_title || category.name;
const categoryDescription = (category: Category) =>
  category.home_description ||
  category.menu_description ||
  category.description ||
  "";
const categoryImage = (category: Category) =>
  category.home_image || category.menu_image || category.image || "";
</script>

<template>
  <section
    v-if="categoryCards.length"
    class="bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]"
  >
    <div
      class="mx-auto max-w-[1500px] px-5 pb-5 pt-6 sm:px-6 lg:w-[calc(100%-96px)] lg:px-0 lg:pb-6 lg:pt-8 2xl:max-w-[1520px]"
    >
      <div class="grid gap-3 lg:gap-[14px]" :class="gridClass">
        <NuxtLink
          v-for="(category, index) in categoryCards"
          :key="category.id"
          :to="localePath(`/shop/${category.slug}`)"
          class="group block transition duration-500 ease-out"
          :class="
            hoverIndex !== null && hoverIndex !== index
              ? 'opacity-[0.46] blur-[1.2px] grayscale-[20%]'
              : 'opacity-100 blur-0 grayscale-0'
          "
          @mouseenter="hoverIndex = index"
          @mouseleave="hoverIndex = null"
        >
          <article class="flex h-full flex-col">
            <div
              class="relative h-[64vh] min-h-[400px] max-h-[580px] overflow-hidden bg-[color:var(--vt-surface-soft)] md:h-[30vw] md:min-h-[330px]"
            >
              <img
                v-if="categoryImage(category)"
                :src="categoryImage(category)"
                :alt="categoryTitle(category)"
                class="h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.025]"
              />
              <div
                class="absolute inset-0 transition duration-500"
                :style="{
                  backgroundColor:
                    hoverIndex !== null && hoverIndex !== index
                      ? 'color-mix(in srgb, var(--vt-bg) 44%, transparent)'
                      : 'transparent',
                }"
              />
            </div>

            <div
              class="flex min-h-[112px] flex-col items-center justify-center px-5 py-5 text-center md:min-h-[126px]"
            >
              <h2
                class="text-[23px] font-light leading-tight tracking-[0.075em] text-[color:var(--vt-ivory)] md:text-[27px] lg:text-[30px]"
              >
                {{ categoryTitle(category) }}
              </h2>
              <p
                v-if="categoryDescription(category)"
                class="mt-2 line-clamp-2 max-w-[430px] text-[13px] leading-6 tracking-[0.02em] text-[color:var(--vt-muted)] md:text-[14px]"
              >
                {{ categoryDescription(category) }}
              </p>
            </div>
          </article>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
