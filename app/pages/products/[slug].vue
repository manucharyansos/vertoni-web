<script setup lang="ts">
import type { Product, ProductVariant } from "~/types";
import RelatedProductsSlider from "~/components/product/RelatedProductsSlider.vue";
import PageSkeleton from "~/components/ui/PageSkeleton.vue";
import { useCartStore } from "~/stores/cart";
import { useNotificationsStore } from "~/stores/notifications";

const { t } = useI18n();
const api = useApi();
const route = useRoute();
const localePath = useLocalePath();
const locale = useLocaleState();
const cart = useCartStore();
const notifications = useNotificationsStore();

const activeImage = ref<string | null>(null);
const activeVariant = ref<ProductVariant | null>(null);
const added = ref(false);

const normalizeList = (value: any) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (Array.isArray(value.data)) return value.data;
  return [];
};

const unwrapResource = <T,>(value: any): T | null => {
  if (!value) return null;
  if (value.data && !Array.isArray(value.data)) return value.data as T;
  return value as T;
};

const {
  data: productResponse,
  pending: productPending,
  refresh: refreshProduct,
} = await useAsyncData(
  () => `product-${route.params.slug}-${locale.value}`,
  () =>
    api(`/products/${route.params.slug}`, { query: { locale: locale.value } }),
  { watch: [locale, () => route.params.slug], lazy: true, dedupe: "defer" },
);

const { data: productsResponse, refresh: refreshProducts } = await useAsyncData(
  () => `related-products-${locale.value}`,
  () => api("/products", { query: { locale: locale.value } }),
  { watch: [locale], lazy: true, dedupe: "defer" },
);

watch(locale, async () => {
  await Promise.all([refreshProduct(), refreshProducts()]);
});

const product = computed<Product | null>(() =>
  unwrapResource<Product>(productResponse.value),
);
const variants = computed<ProductVariant[]>(() =>
  normalizeList(product.value?.variants),
);

const gallery = computed(() => {
  const images = normalizeList(product.value?.images);
  const main = product.value?.main_image
    ? [{ id: 0, image: product.value.main_image, sort_order: -1 }]
    : [];
  const unique = [...main, ...images]
    .map((item: any) => ({
      id: item.id ?? item.image ?? item.url,
      image: item.url || item.image || "",
      sort_order: item.sort_order ?? 0,
    }))
    .filter((item: any) => Boolean(item.image))
    .filter(
      (item: any, index: number, arr: any[]) =>
        arr.findIndex((x) => x.image === item.image) === index,
    );
  return unique;
});

const normalizeHighlightText = (item: any) => {
  const value =
    typeof item === "string" ? item : item?.value || item?.label || item?.title;
  if (!value) return null;
  return String(value).trim().toLowerCase() === "highlights"
    ? t("productPage.highlights")
    : value;
};

const highlights = computed(() =>
  normalizeList(product.value?.highlights)
    .map(normalizeHighlightText)
    .filter(Boolean),
);
const specifications = computed(() =>
  normalizeList(product.value?.specifications),
);
const isInitialLoading = computed(() => productPending.value && !productResponse.value);

watch(
  product,
  (value) => {
    activeImage.value = value?.main_image || gallery.value[0]?.image || null;
    activeVariant.value = variants.value[0] || null;
    added.value = false;
  },
  { immediate: true },
);

watch(activeVariant, (variant) => {
  if (variant?.image) activeImage.value = variant.image;
  added.value = false;
});

const uniqueProducts = (items: Product[]) => {
  const seen = new Set<number>();
  return items.filter((item) => {
    if (!item?.id || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
};

const relatedProducts = computed(() => {
  const current = product.value;
  if (!current) return [];

  const fromApi = normalizeList(current.related_products)
    .filter((item: Product) => item.id !== current.id);

  if (fromApi.length) return uniqueProducts(fromApi).slice(0, 8);

  const allProducts = normalizeList(productsResponse.value)
    .filter((item: Product) => item.id !== current.id);

  const sameCategory = allProducts.filter(
    (item: Product) =>
      item.category_id === current.category_id ||
      item.category?.id === current.category?.id,
  );

  const fallback = allProducts.filter(
    (item: Product) =>
      item.category_id !== current.category_id &&
      item.category?.id !== current.category?.id,
  );

  return uniqueProducts([...sameCategory, ...fallback]).slice(0, 8);
});
const priceToShow = computed(
  () =>
    activeVariant.value?.price ||
    product.value?.display_price ||
    product.value?.price ||
    null,
);
const oldPriceToShow = computed(
  () => product.value?.display_old_price || product.value?.old_price || null,
);
const imageToShow = computed(
  () =>
    activeVariant.value?.image ||
    activeImage.value ||
    product.value?.main_image ||
    product.value?.default_image ||
    null,
);
const selectedStock = computed(() =>
  Number(activeVariant.value?.stock ?? product.value?.stock ?? 0),
);
const canAddToCart = computed(() =>
  Boolean(
    product.value && Number(priceToShow.value) > 0 && selectedStock.value > 0,
  ),
);

const config = useRuntimeConfig();
const siteUrl = computed(() =>
  String(config.public.siteUrl || "https://verthoni.com").replace(/\/$/, ""),
);

useSeoMeta({
  title: computed(() =>
    product.value?.name ? `${product.value.name} | VERTONI` : "VERTONI",
  ),
  description: computed(() =>
    product.value?.short_description ||
    "Կաշվե ձեռագործ արտադրանք VERTONI-ից՝ ընտրված նյութերով և մաքուր ավարտով։",
  ),
  ogTitle: computed(() =>
    product.value?.name ? `${product.value.name} | VERTONI` : "VERTONI",
  ),
  ogDescription: computed(() =>
    product.value?.short_description ||
    "Կաշվե ձեռագործ արտադրանք VERTONI-ից՝ ընտրված նյութերով և մաքուր ավարտով։",
  ),
  ogImage: computed(() => imageToShow.value || `${siteUrl.value}/og-image.jpg`),
  ogUrl: computed(() => `${siteUrl.value}${route.path}`),
  twitterCard: "summary_large_image",
});

const formatPrice = (value: string | number | null | undefined) => {
  if (value === null || value === undefined || value === "") return "";
  return `${value} ֏`;
};

const variantLabel = (variant: ProductVariant) => {
  return (
    [variant.size, variant.color].filter(Boolean).join(" / ") ||
    variant.sku ||
    `Variant ${variant.id}`
  );
};

const addToCart = () => {
  if (!product.value) return;

  if (!canAddToCart.value) {
    notifications.warning(t("notifications.outOfStockTitle"), product.value.name);
    return;
  }

  cart.addItem({
    product_id: product.value.id,
    variant_id: activeVariant.value?.id ?? null,
    name: product.value.name,
    slug: product.value.slug,
    image: imageToShow.value,
    price: Number(priceToShow.value),
    quantity: 1,
    stock: selectedStock.value,
    size: activeVariant.value?.size ?? null,
    color: activeVariant.value?.color ?? null,
  });

  notifications.success(t("notifications.addedToCartTitle"), t("notifications.addedToCartText"));
  added.value = true;
  window.setTimeout(() => {
    added.value = false;
  }, 1800);
};
</script>

<template>
  <main
    class="pb-[108px] lg:pb-0"
    :style="{ backgroundColor: 'var(--vt-bg)', color: 'var(--vt-ivory)' }"
  >
    <PageSkeleton v-if="isInitialLoading" type="product" />

    <div v-else class="container-shell pb-[72px] pt-[54px] lg:py-[128px]">
      <div
        v-if="product"
        class="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
      >
        <div class="space-y-4">
          <div
            class="overflow-hidden border -mx-3 sm:-mx-4 md:-mx-6 lg:mx-0"
            :style="{
              borderColor: 'var(--vt-line)',
              backgroundColor: 'var(--vt-surface-elevated)',
            }"
          >
            <a
              v-if="imageToShow"
              :href="imageToShow"
              target="_blank"
              rel="noopener"
              class="block cursor-zoom-in"
            >
              <img
                :src="imageToShow"
                :alt="product.name"
                class="h-[72svh] min-h-[360px] w-full object-cover transition duration-700 hover:scale-[1.02] sm:min-h-[480px] lg:h-[64vh] lg:min-h-[440px] xl:h-[620px]"
              />
            </a>
            <div
              v-else
              class="flex h-[72svh] min-h-[360px] items-center justify-center text-sm sm:min-h-[480px] lg:h-[460px] xl:h-[620px]"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ t("productPage.noImage") }}
            </div>
          </div>

          <div
            v-if="gallery.length > 1"
            class="grid grid-cols-4 gap-3 sm:grid-cols-5"
          >
            <button
              v-for="item in gallery"
              :key="item.id + '-' + item.image"
              type="button"
              class="overflow-hidden border"
              :style="{
                borderColor:
                  imageToShow === item.image
                    ? 'var(--vt-gold)'
                    : 'var(--vt-line)',
              }"
              @click="activeImage = item.image"
            >
              <img
                :src="item.image"
                :alt="product.name"
                class="h-24 w-full object-cover transition duration-500 hover:scale-110"
              />
            </button>
          </div>
        </div>

        <div
          class="border p-5 md:p-8 lg:sticky lg:top-[150px]"
          :style="{
            borderColor: 'var(--vt-line)',
            backgroundColor: 'var(--vt-surface-elevated)',
          }"
        >
          <p
            v-if="product.category?.name"
            class="text-sm uppercase tracking-[0.18em]"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ product.category.name }}
          </p>
          <h1 class="mt-3 page-title">{{ product.name }}</h1>
          <p
            v-if="product.short_description"
            class="mt-5 text-base leading-7"
            :style="{ color: 'var(--vt-ivory-soft)' }"
          >
            {{ product.short_description }}
          </p>

          <div class="mt-6 flex items-end gap-3">
            <div
              class="text-3xl font-semibold"
              :style="{ color: 'var(--vt-gold-soft)' }"
            >
              {{ formatPrice(priceToShow) }}
            </div>
            <div
              v-if="oldPriceToShow"
              class="text-lg line-through"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ formatPrice(oldPriceToShow) }}
            </div>
          </div>

          <div
            class="mt-6 grid gap-3 border-y py-5 text-sm sm:grid-cols-2"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div v-if="product.sku">
              <div
                class="text-[10px] uppercase tracking-[0.24em]"
                :style="{ color: 'var(--vt-muted)' }"
              >
                {{ t("productPage.sku") }}
              </div>
              <div class="mt-1" :style="{ color: 'var(--vt-ivory-soft)' }">
                {{ product.sku }}
              </div>
            </div>
            <div>
              <div
                class="text-[10px] uppercase tracking-[0.24em]"
                :style="{ color: 'var(--vt-muted)' }"
              >
                {{ t("productPage.availability") }}
              </div>
              <div
                class="mt-1"
                :style="{
                  color:
                    selectedStock > 0
                      ? 'var(--vt-ivory-soft)'
                      : 'var(--vt-muted)',
                }"
              >
                {{
                  selectedStock > 0
                    ? `${t("productPage.inStock")} · ${selectedStock}`
                    : t("productPage.outOfStock")
                }}
              </div>
            </div>
          </div>

          <div v-if="variants.length" class="mt-8">
            <div
              class="mb-3 text-xs uppercase tracking-[0.2em]"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ t("productPage.selectVariant") }}
            </div>
            <div class="flex flex-wrap gap-3">
              <button
                v-for="variant in variants"
                :key="variant.id"
                type="button"
                class="border px-4 py-2 text-sm"
                :style="{
                  borderColor:
                    activeVariant?.id === variant.id
                      ? 'var(--vt-gold)'
                      : 'var(--vt-line)',
                  color:
                    activeVariant?.id === variant.id
                      ? 'var(--vt-gold-soft)'
                      : 'var(--vt-ivory)',
                  backgroundColor:
                    activeVariant?.id === variant.id
                      ? 'color-mix(in srgb, var(--vt-gold) 8%, transparent)'
                      : 'transparent',
                }"
                @click="activeVariant = variant"
              >
                {{ variantLabel(variant) }}
              </button>
            </div>
          </div>

          <div class="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              class="luxury-button luxury-button--solid w-full sm:w-auto"
              :disabled="!canAddToCart"
              :class="!canAddToCart ? 'cursor-not-allowed opacity-50' : ''"
              @click="addToCart"
            >
              {{
                added
                  ? t("productPage.addedToCart")
                  : t("productPage.addToCart")
              }}
            </button>

            <NuxtLink
              :to="
                localePath({
                  path: '/custom-order',
                  query: { product_id: product.id, product: product.name },
                })
              "
              class="luxury-button luxury-button--ghost w-full sm:w-auto"
            >
              {{ t("common.bespokeRequest") }}
            </NuxtLink>
          </div>

          <div
            v-if="highlights.length"
            class="mt-8 border-t pt-8"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div
              class="mb-4 text-xs uppercase tracking-[0.2em]"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ t("productPage.highlights") }}
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <div
                v-for="item in highlights"
                :key="item"
                class="border px-4 py-3 text-sm"
                :style="{
                  borderColor: 'var(--vt-line)',
                  color: 'var(--vt-ivory-soft)',
                }"
              >
                {{ item }}
              </div>
            </div>
          </div>

          <div v-if="activeVariant?.attributes?.length" class="mt-8">
            <div
              class="mb-3 text-xs uppercase tracking-[0.2em]"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ t("common.variantDetails") }}
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <div
                v-for="item in activeVariant.attributes"
                :key="`${item.key}-${item.value}`"
                class="border p-4"
                :style="{ borderColor: 'var(--vt-line)' }"
              >
                <div
                  class="text-xs uppercase tracking-[0.16em]"
                  :style="{ color: 'var(--vt-muted)' }"
                >
                  {{ item.label }}
                </div>
                <div class="mt-2 text-sm" :style="{ color: 'var(--vt-ivory)' }">
                  {{ item.value }}
                </div>
              </div>
            </div>
          </div>

          <div
            v-if="specifications.length"
            class="mt-8 border-t pt-8"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div
              class="mb-4 text-xs uppercase tracking-[0.2em]"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ t("common.specifications") }}
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <div
                v-for="item in specifications"
                :key="`${item.key}-${item.value}`"
                class="border p-4"
                :style="{ borderColor: 'var(--vt-line)' }"
              >
                <div
                  class="text-xs uppercase tracking-[0.16em]"
                  :style="{ color: 'var(--vt-muted)' }"
                >
                  {{ item.label }}
                </div>
                <div class="mt-2 text-sm" :style="{ color: 'var(--vt-ivory)' }">
                  {{ item.value }}
                </div>
              </div>
            </div>
          </div>

          <div
            v-if="product.description"
            class="mt-8 border-t pt-8"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div
              class="mb-3 text-xs uppercase tracking-[0.2em]"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ t("common.description") }}
            </div>
            <div
              class="max-w-none leading-7"
              :style="{ color: 'var(--vt-ivory-soft)' }"
              v-html="product.description"
            />
          </div>
        </div>
      </div>

      <div
        v-else
        class="border p-12 text-center"
        :style="{ borderColor: 'var(--vt-line)', color: 'var(--vt-muted)' }"
      >
        {{ t("common.productNotFound") }}
      </div>

      <section class="mt-16 lg:mt-20">
        <RelatedProductsSlider :products="relatedProducts" />
      </section>
    </div>

    <div
      v-if="product"
      class="fixed inset-x-0 bottom-0 z-[60] border-t p-3 lg:hidden"
      :style="{
        borderColor: 'var(--vt-line)',
        backgroundColor:
          'color-mix(in srgb, var(--vt-surface-elevated) 96%, transparent 4%)',
        backdropFilter: 'blur(12px)',
      }"
    >
      <div class="space-y-3">
        <div class="min-w-0 px-1">
          <div class="truncate text-sm" :style="{ color: 'var(--vt-muted)' }">
            {{ product.name }}
          </div>
          <div
            class="text-base font-medium"
            :style="{ color: 'var(--vt-ivory)' }"
          >
            {{ formatPrice(priceToShow) }}
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <button
            type="button"
            class="inline-flex min-h-[50px] items-center justify-center px-4 text-[11px] uppercase tracking-[0.18em]"
            :style="{ backgroundColor: '#16120f', color: '#f8f3ed' }"
            :disabled="!canAddToCart"
            :class="!canAddToCart ? 'cursor-not-allowed opacity-50' : ''"
            @click="addToCart"
          >
            {{
              added ? t("productPage.addedToCart") : t("productPage.addToCart")
            }}
          </button>

          <NuxtLink
            :to="
              localePath({
                path: '/custom-order',
                query: { product_id: product.id, product: product.name },
              })
            "
            class="inline-flex min-h-[50px] items-center justify-center border px-4 text-center text-[11px] uppercase tracking-[0.18em]"
            :style="{
              borderColor: 'var(--vt-line-strong)',
              color: 'var(--vt-ivory)',
              backgroundColor: 'var(--vt-surface-elevated)',
            }"
          >
            {{ t("common.bespokeRequest") }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </main>
</template>
