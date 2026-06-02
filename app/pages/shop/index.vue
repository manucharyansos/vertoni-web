<script setup lang="ts">
import type { Category, Product } from "~/types";
import ProductCard from "~/components/product/ProductCard.vue";
import PageSkeleton from "~/components/ui/PageSkeleton.vue";
import {
  buildCategoryTree,
  categoryFallbackImage,
  filterProductsByCategoryTree,
  flattenCategoryTree,
  normalizeList,
} from "~/composables/useCatalog";

const { t } = useI18n();
const api = useApi();
const locale = useLocaleState();
const localePath = useLocalePath();
const route = useRoute();

const search = ref("");
const activeCategoryId = ref<number | null>(null);
const sortBy = ref<"featured" | "price_asc" | "price_desc" | "name">(
  "featured",
);

const {
  data: categoriesResponse,
  pending: categoriesPending,
  refresh: refreshCategories,
} = await useAsyncData(
    () => `shop-categories-${locale.value}`,
    () => api("/categories", { query: { locale: locale.value, tree: 1 } }),
    { watch: [locale], lazy: true, dedupe: "defer" },
  );

const {
  data: productsResponse,
  pending,
  refresh: refreshProducts,
} = await useAsyncData(
  () => `shop-products-${locale.value}`,
  () => api("/products", { query: { locale: locale.value } }),
  { watch: [locale], lazy: true, dedupe: "defer" },
);

watch(locale, async () => {
  await Promise.all([refreshCategories(), refreshProducts()]);
});

const categoryTree = computed(() =>
  buildCategoryTree(normalizeList<Category>(categoriesResponse.value)),
);
const categories = computed(() => flattenCategoryTree(categoryTree.value));
const rootCategories = computed(() => categoryTree.value.slice(0, 8));
const products = computed(() => normalizeList<Product>(productsResponse.value));
const isInitialLoading = computed(
  () => (categoriesPending.value && !categoriesResponse.value) || (pending.value && !productsResponse.value),
);

watch(
  [() => route.query.category, categories],
  ([value]) => {
    if (!value) {
      activeCategoryId.value = null;
      return;
    }
    const slug = Array.isArray(value) ? value[0] : value;
    const matched = categories.value.find((item) => item.slug === slug);
    activeCategoryId.value = matched?.id || null;
  },
  { immediate: true },
);

const activeCategory = computed(
  () =>
    categories.value.find((item) => item.id === activeCategoryId.value) || null,
);

const filteredProducts = computed(() => {
  let list = filterProductsByCategoryTree(
    products.value,
    categories.value,
    activeCategoryId.value,
  );
  const needle = search.value.trim().toLowerCase();
  if (needle) {
    list = list.filter((item) =>
      [item.name, item.short_description, item.category?.name]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(needle)),
    );
  }
  if (sortBy.value === "price_asc")
    list = [...list].sort(
      (a, b) => Number(a.price || 0) - Number(b.price || 0),
    );
  else if (sortBy.value === "price_desc")
    list = [...list].sort(
      (a, b) => Number(b.price || 0) - Number(a.price || 0),
    );
  else if (sortBy.value === "name")
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  else
    list = [...list].sort(
      (a, b) => Number(b.is_featured) - Number(a.is_featured),
    );
  return list;
});
</script>

<template>
  <div
    class="text-[color:var(--vt-ivory)]"
    :style="{ backgroundColor: 'var(--vt-bg)' }"
  >
    <PageSkeleton v-if="isInitialLoading" type="catalog" />

    <template v-else>
    <section class="container-shell pt-[58px] lg:pt-[112px]">
      <div class="relative overflow-hidden border luxury-panel">
        <div class="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div class="p-6 sm:p-8 lg:p-12">
            <div class="editorial-kicker">{{ t("shopPage.heroEyebrow") }}</div>
            <h1 class="mt-6 page-title max-w-3xl text-[color:var(--vt-ivory)]">
              {{ t("shopPage.heroTitle") }}
            </h1>
            <p
              class="mt-6 max-w-2xl text-sm leading-7 text-[color:var(--vt-muted)] sm:text-base"
            >
              {{ t("shopPage.heroText") }}
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                class="luxury-button luxury-button--solid"
                @click="activeCategoryId = null"
              >
                {{ t("common.allProducts") }}
              </button>
              <NuxtLink
                :to="localePath('/custom-order')"
                class="luxury-button luxury-button--ghost"
                >{{ t("common.bespokeRequest") }}</NuxtLink
              >
            </div>
          </div>
          <div
            class="relative min-h-[260px] overflow-hidden border-t border-[color:var(--vt-line)] sm:min-h-[320px] lg:border-l lg:border-t-0"
          >
            <img
              :src="
                activeCategory?.menu_image ||
                activeCategory?.image ||
                categoryFallbackImage(activeCategory?.slug)
              "
              :alt="activeCategory?.name || t('common.shopBanner')"
              class="absolute inset-0 h-full w-full object-cover"
            />
            <div
              class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent"
            />
            <div class="absolute inset-x-0 bottom-0 p-8 sm:p-10">
              <div
                class="text-[11px] uppercase tracking-[0.28em] text-[color:var(--vt-gold-soft)]"
              >
                {{ t("shopPage.currentFocus") }}
              </div>
              <div
                class="mt-3 luxury-serif text-4xl text-[color:var(--vt-ivory)]"
              >
                {{
                  activeCategory?.menu_title ||
                  activeCategory?.name ||
                  t("common.allProducts")
                }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="container-shell pt-8 lg:pt-12">
      <div class="grid gap-7 lg:grid-cols-[300px_1fr] lg:gap-10">
        <aside class="space-y-8">
          <div
            class="border p-6"
            :style="{
              borderColor: 'var(--vt-line)',
              backgroundColor: 'var(--vt-surface-elevated)',
            }"
          >
            <div
              class="text-[11px] uppercase tracking-[0.28em] text-[color:var(--vt-gold-soft)]"
            >
              {{ t("nav.categories") }}
            </div>
            <div class="mt-5 space-y-4">
              <button
                type="button"
                class="w-full border px-4 py-3 text-left text-sm uppercase tracking-[0.16em]"
                :style="
                  !activeCategoryId
                    ? {
                        borderColor: 'var(--vt-gold)',
                        color: 'var(--vt-gold-soft)',
                      }
                    : {
                        borderColor: 'var(--vt-line)',
                        color: 'var(--vt-ivory)',
                      }
                "
                @click="activeCategoryId = null"
              >
                {{ t("common.all") }}
              </button>

              <div
                v-for="category in rootCategories"
                :key="category.id"
                class="space-y-3"
              >
                <button
                  type="button"
                  class="w-full border px-4 py-3 text-left text-sm uppercase tracking-[0.16em]"
                  :style="
                    activeCategoryId === category.id
                      ? {
                          borderColor: 'var(--vt-gold)',
                          color: 'var(--vt-gold-soft)',
                        }
                      : {
                          borderColor: 'var(--vt-line)',
                          color: 'var(--vt-ivory)',
                        }
                  "
                  @click="activeCategoryId = category.id"
                >
                  {{ category.menu_title || category.name }}
                </button>
                <div v-if="category.children.length" class="grid gap-2 pl-3">
                  <NuxtLink
                    v-for="child in category.children.slice(0, 8)"
                    :key="child.id"
                    :to="localePath(`/shop/${child.slug}`)"
                    class="text-sm text-[color:var(--vt-muted)] hover:text-[color:var(--vt-gold-soft)]"
                    >{{ child.menu_title || child.name }}</NuxtLink
                  >
                </div>
              </div>
            </div>
          </div>

          <div
            class="border p-6"
            :style="{
              borderColor: 'var(--vt-line)',
              backgroundColor: 'var(--vt-surface-elevated)',
            }"
          >
            <div
              class="text-[11px] uppercase tracking-[0.28em] text-[color:var(--vt-gold-soft)]"
            >
              {{ t("shopPage.refine") }}
            </div>
            <div class="mt-5 space-y-4">
              <input
                v-model="search"
                type="search"
                :placeholder="t('common.searchProducts')"
                class="luxury-input"
              />
              <select
                v-model="sortBy"
                class="luxury-input"
                :style="{ backgroundColor: 'var(--vt-surface)' }"
              >
                <option value="featured">
                  {{ t("shopPage.featuredFirst") }}
                </option>
                <option value="price_asc">
                  {{ t("shopPage.priceLowHigh") }}
                </option>
                <option value="price_desc">
                  {{ t("shopPage.priceHighLow") }}
                </option>
                <option value="name">{{ t("shopPage.name") }}</option>
              </select>
            </div>
          </div>
        </aside>

        <div>
          <div
            class="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-5"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div>
              <div
                class="text-[11px] uppercase tracking-[0.28em] text-[color:var(--vt-gold-soft)]"
              >
                {{ t("common.catalog") }}
              </div>
              <div
                class="mt-3 text-2xl uppercase tracking-[0.1em] text-[color:var(--vt-ivory)]"
              >
                {{
                  activeCategory?.menu_title ||
                  activeCategory?.name ||
                  t("common.allProducts")
                }}
              </div>
            </div>
            <div class="text-sm text-[color:var(--vt-muted)]">
              {{ filteredProducts.length }} {{ t("common.results") }}
            </div>
          </div>

          <div
            v-if="pending"
            class="border p-10 text-center text-sm text-[color:var(--vt-muted)]"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            {{ t("common.loadingCatalog") }}
          </div>
          <div
            v-else-if="filteredProducts.length"
            class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
          >
            <ProductCard
              v-for="product in filteredProducts"
              :key="product.id"
              :product="product"
            />
          </div>
          <div
            v-else
            class="border border-dashed p-10 text-center text-sm text-[color:var(--vt-muted)]"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            {{ t("common.noProductsSelectedFilters") }}
          </div>
        </div>
      </div>
    </section>
    </template>
  </div>
</template>
