<script setup lang="ts">
import ProductCard from "~/components/product/ProductCard.vue";
import PageSkeleton from "~/components/ui/PageSkeleton.vue";
import { categoryFallbackImage } from "~/composables/useCatalog";

const { t } = useI18n();
const api = useApi();
const route = useRoute();
const locale = useLocaleState();
const localePath = useLocalePath();

const sort = ref("");
const selectedColor = ref("");
const selectedSize = ref("");
const filtersOpen = ref(false);
const viewMode = ref<"2" | "3" | "4">("4");

const { data: categoriesResponse, pending: categoriesPending } = await useAsyncData(
  () => `category-tree-${locale.value}`,
  () => api("/categories", { query: { locale: locale.value, tree: 1 } }),
  { watch: [locale], server: false, lazy: true },
);

const { data: productsResponse, pending } = await useAsyncData(
  () =>
    `category-products-${route.params.slug}-${locale.value}-${sort.value}-${selectedColor.value}-${selectedSize.value}`,
  () =>
    api("/products", {
      query: {
        locale: locale.value,
        category_slug: route.params.slug,
        sort: sort.value || undefined,
        color: selectedColor.value || undefined,
        size: selectedSize.value || undefined,
      },
    }),
  {
    watch: [locale, () => route.params.slug, sort, selectedColor, selectedSize],
    server: false,
    lazy: true,
  },
);

const categories = computed(() =>
  Array.isArray((categoriesResponse.value as any)?.data)
    ? (categoriesResponse.value as any).data
    : categoriesResponse.value || [],
);
const products = computed(() =>
  Array.isArray((productsResponse.value as any)?.data)
    ? (productsResponse.value as any).data
    : productsResponse.value || [],
);
const isInitialLoading = computed(
  () => (categoriesPending.value && !categoriesResponse.value) || (pending.value && !productsResponse.value),
);

function findCategoryBySlug(nodes: any[], slug: string): any | null {
  for (const node of nodes || []) {
    if (node.slug === slug) return node;
    if (node.children?.length) {
      const found = findCategoryBySlug(node.children, slug);
      if (found) return found;
    }
  }
  return null;
}

const currentCategory = computed(() =>
  findCategoryBySlug(categories.value, String(route.params.slug)),
);
const categoryHeroImage = computed(
  () =>
    currentCategory.value?.menu_image ||
    currentCategory.value?.home_image ||
    currentCategory.value?.image ||
    categoryFallbackImage(currentCategory.value?.slug),
);
const categoryTitle = computed(
  () =>
    currentCategory.value?.menu_title ||
    currentCategory.value?.home_title ||
    currentCategory.value?.name ||
    "",
);
const categoryDescription = computed(
  () =>
    currentCategory.value?.menu_description ||
    currentCategory.value?.home_description ||
    currentCategory.value?.description ||
    "",
);

const availableColors = computed(() => [
  ...new Set(
    products.value
      .flatMap((item: any) => item.available_colors || [])
      .filter(Boolean),
  ),
]);
const availableSizes = computed(() => [
  ...new Set(
    products.value
      .flatMap((item: any) => item.available_sizes || [])
      .filter(Boolean),
  ),
]);

const resultLabel = computed(() => {
  const total = products.value.length;
  if (locale.value === "hy") return `${total} ${t("common.results")}`;
  if (locale.value === "ru") return `${total} ${t("common.results")}`;
  return `${total} ${t("common.results")}`;
});

const gridClass = computed(() => {
  if (viewMode.value === "2") return "grid-cols-2";
  if (viewMode.value === "3") return "grid-cols-3";
  return "grid-cols-4";
});

const setViewMode = (cols: string) => {
  if (cols === "2" || cols === "3" || cols === "4") viewMode.value = cols;
};

const resetFilters = () => {
  sort.value = "";
  selectedColor.value = "";
  selectedSize.value = "";
};
</script>

<template>
  <main
    class="pt-[52px] lg:pt-[104px]"
    :style="{ backgroundColor: 'var(--vt-bg)', color: 'var(--vt-ivory)' }"
  >
    <PageSkeleton v-if="isInitialLoading" type="catalog" />

    <template v-else>
    <section
      class="relative h-[34vh] min-h-[220px] w-full overflow-hidden md:h-[50vh] md:min-h-[380px] xl:h-[56vh]"
    >
      <img
        v-if="categoryHeroImage"
        :src="categoryHeroImage"
        :alt="categoryTitle || t('common.shopBanner')"
        class="h-full w-full object-cover"
      />
      <div v-else class="h-full w-full bg-[color:var(--vt-surface-soft)]" />
      <div
        class="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"
      />

      <div
        class="absolute inset-x-0 bottom-6 px-5 text-center text-white md:bottom-10"
      >
        <h1
          class="luxury-serif text-[30px] font-light leading-none tracking-[0.14em] md:text-[52px] xl:text-[66px]"
        >
          {{ categoryTitle }}
        </h1>
        <p
          v-if="categoryDescription"
          class="mx-auto mt-4 max-w-[720px] text-[13px] leading-6 text-white/82 md:text-[15px] md:leading-7"
        >
          {{ categoryDescription }}
        </p>
      </div>
    </section>

    <section
      class="border-b px-4 py-4 md:px-8 xl:px-12"
      :style="{
        borderColor: 'var(--vt-line)',
        backgroundColor: 'var(--vt-bg)',
      }"
    >
      <div
        class="grid w-full grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]"
      >
        <button
          type="button"
          class="justify-self-start border-b pb-1 text-[11px] uppercase tracking-[0.28em] transition hover:text-[color:var(--vt-gold)]"
          :style="{
            borderColor: filtersOpen
              ? 'var(--vt-gold)'
              : 'var(--vt-line-strong)',
            color: filtersOpen ? 'var(--vt-gold)' : 'var(--vt-ivory)',
          }"
          @click="filtersOpen = !filtersOpen"
        >
          {{ t("common.filterAndSorting") }}
        </button>

        <div
          class="justify-self-center text-[11px] uppercase tracking-[0.22em]"
          :style="{ color: 'var(--vt-muted)' }"
        >
          {{ resultLabel }}
        </div>

        <div class="flex items-center justify-start gap-3 md:justify-self-end">
          <span
            class="text-[10px] uppercase tracking-[0.24em]"
            :style="{ color: 'var(--vt-muted)' }"
            >{{ t("categoryPage.view") }}</span
          >
          <button
            v-for="cols in ['2', '3', '4']"
            :key="cols"
            type="button"
            class="grid h-8 w-8 place-items-center border transition"
            :style="
              viewMode === cols
                ? { borderColor: 'var(--vt-ivory)', color: 'var(--vt-ivory)' }
                : { borderColor: 'var(--vt-line)', color: 'var(--vt-muted)' }
            "
            :aria-label="`${cols} ${t('categoryPage.view')}`"
            @click="setViewMode(cols)"
          >
            <span
              class="grid h-3.5 w-4 gap-[2px]"
              :style="{
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              }"
            >
              <span
                v-for="i in Number(cols)"
                :key="i"
                class="block h-full"
                :style="{
                  backgroundColor:
                    viewMode === cols ? 'var(--vt-ivory)' : 'var(--vt-muted)',
                }"
              />
            </span>
          </button>
        </div>
      </div>
    </section>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="-translate-y-3 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-3 opacity-0"
    >
      <section
        v-if="filtersOpen"
        class="border-b px-4 py-7 md:px-8 xl:px-12"
        :style="{
          borderColor: 'var(--vt-line)',
          backgroundColor: 'var(--vt-surface)',
        }"
      >
        <div class="grid gap-8 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
          <label class="grid gap-3 text-sm">
            <span
              class="text-[10px] uppercase tracking-[0.3em] text-[color:var(--vt-muted)]"
              >{{ t("common.sort") }}</span
            >
            <select
              v-model="sort"
              class="w-full border-b bg-transparent px-0 py-3 text-sm outline-none"
              :style="{
                borderColor: 'var(--vt-line)',
                color: 'var(--vt-ivory)',
              }"
            >
              <option value="">{{ t("common.sort") }}</option>
              <option value="price_asc">
                {{ t("shopPage.priceLowHigh") }}
              </option>
              <option value="price_desc">
                {{ t("shopPage.priceHighLow") }}
              </option>
              <option value="name">{{ t("shopPage.name") }}</option>
            </select>
          </label>

          <div v-if="availableSizes.length">
            <div
              class="mb-3 text-[10px] uppercase tracking-[0.3em] text-[color:var(--vt-muted)]"
            >
              {{ t("common.size") }}
            </div>
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                class="border px-3 py-2 text-[11px] uppercase tracking-[0.2em]"
                :style="
                  !selectedSize
                    ? {
                        borderColor: 'var(--vt-gold)',
                        color: 'var(--vt-gold-soft)',
                      }
                    : {
                        borderColor: 'var(--vt-line)',
                        color: 'var(--vt-ivory)',
                      }
                "
                @click="selectedSize = ''"
              >
                {{ t("common.all") }}
              </button>
              <button
                v-for="item in availableSizes"
                :key="item"
                type="button"
                class="border px-3 py-2 text-[11px] uppercase tracking-[0.2em]"
                :style="
                  selectedSize === item
                    ? {
                        borderColor: 'var(--vt-gold)',
                        color: 'var(--vt-gold-soft)',
                      }
                    : {
                        borderColor: 'var(--vt-line)',
                        color: 'var(--vt-ivory)',
                      }
                "
                @click="selectedSize = item"
              >
                {{ item }}
              </button>
            </div>
          </div>

          <div v-if="availableColors.length">
            <div
              class="mb-3 text-[10px] uppercase tracking-[0.3em] text-[color:var(--vt-muted)]"
            >
              {{ t("common.color") }}
            </div>
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                class="border px-3 py-2 text-[11px] uppercase tracking-[0.2em]"
                :style="
                  !selectedColor
                    ? {
                        borderColor: 'var(--vt-gold)',
                        color: 'var(--vt-gold-soft)',
                      }
                    : {
                        borderColor: 'var(--vt-line)',
                        color: 'var(--vt-ivory)',
                      }
                "
                @click="selectedColor = ''"
              >
                {{ t("common.all") }}
              </button>
              <button
                v-for="item in availableColors"
                :key="item"
                type="button"
                class="border px-3 py-2 text-[11px] uppercase tracking-[0.2em]"
                :style="
                  selectedColor === item
                    ? {
                        borderColor: 'var(--vt-gold)',
                        color: 'var(--vt-gold-soft)',
                      }
                    : {
                        borderColor: 'var(--vt-line)',
                        color: 'var(--vt-ivory)',
                      }
                "
                @click="selectedColor = item"
              >
                {{ item }}
              </button>
            </div>
          </div>

          <button
            type="button"
            class="w-fit border px-5 py-3 text-[11px] uppercase tracking-[0.24em]"
            :style="{ borderColor: 'var(--vt-line)', color: 'var(--vt-ivory)' }"
            @click="resetFilters"
          >
            {{ t("common.resetFilters") }}
          </button>
        </div>
      </section>
    </Transition>

    <section class="w-full px-0 pb-12 pt-4 md:pb-16">
      <div
        v-if="pending"
        class="py-20 text-center"
        :style="{ color: 'var(--vt-muted)' }"
      >
        {{ t("common.loading") }}
      </div>

      <div
        v-else-if="products.length"
        class="grid w-full gap-x-2 gap-y-2 px-2 md:gap-x-4 md:px-4 xl:px-5"
        :class="gridClass"
      >
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          context="catalog"
        />
      </div>

      <div
        v-else
        class="mx-4 border border-dashed px-6 py-16 text-center md:mx-8 xl:mx-12"
        :style="{ borderColor: 'var(--vt-line)', color: 'var(--vt-muted)' }"
      >
        {{ t("common.noProducts") }}
      </div>
    </section>
    </template>
  </main>
</template>
