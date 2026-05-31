<script setup lang="ts">
import ProductCard from "~/components/product/ProductCard.vue";
import { useWishlistStore } from "~/stores/wishlist";
import { useNotificationsStore } from "~/stores/notifications";

const { t } = useI18n();
const localePath = useLocalePath();
const wishlist = useWishlistStore();
const notifications = useNotificationsStore();

onMounted(() => {
  wishlist.init();
});


const clearWishlist = () => {
  if (!import.meta.client) return;
  if (!window.confirm(t("notifications.confirmClearWishlist"))) return;

  wishlist.clear();
  notifications.success(t("notifications.wishlistCleared"));
};

const products = computed(() =>
  wishlist.items.map((item) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    price: item.price,
    old_price: null,
    display_price: item.price,
    display_old_price: null,
    main_image: item.image,
    default_image: item.image,
    images: item.image
      ? [{ id: item.id, image: item.image, url: item.image, sort_order: 0 }]
      : [],
    available_colors: [],
    variants: [],
    color_count: 0,
    is_featured: false,
  })),
);
</script>

<template>
  <main
    class="min-h-screen pt-[64px] lg:pt-[144px]"
    :style="{ backgroundColor: 'var(--vt-bg)', color: 'var(--vt-ivory)' }"
  >
    <section class="container-shell py-10 lg:py-14">
      <div
        class="flex flex-col gap-4 border-b pb-8 md:flex-row md:items-end md:justify-between"
        :style="{ borderColor: 'var(--vt-line)' }"
      >
        <div>
          <p
            class="text-[11px] uppercase tracking-[0.28em]"
            :style="{ color: 'var(--vt-gold-soft)' }"
          >
            {{ t("wishlist.eyebrow") }}
          </p>
          <h1 class="mt-3 page-title">{{ t("wishlist.title") }}</h1>
        </div>
        <button
          v-if="wishlist.count"
          type="button"
          class="border px-5 py-3 text-[11px] uppercase tracking-[0.22em]"
          :style="{ borderColor: 'var(--vt-line)', color: 'var(--vt-muted)' }"
          @click="clearWishlist"
        >
          {{ t("wishlist.clear") }}
        </button>
      </div>

      <div
        v-if="products.length"
        class="grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product as any"
          context="catalog"
        />
      </div>

      <div v-else class="mx-auto max-w-xl py-24 text-center">
        <p class="text-lg" :style="{ color: 'var(--vt-muted)' }">
          {{ t("wishlist.empty") }}
        </p>
        <NuxtLink
          :to="localePath('/shop')"
          class="luxury-button luxury-button--solid mt-8 inline-flex"
        >
          {{ t("cartPage.continueShopping") }}
        </NuxtLink>
      </div>
    </section>
  </main>
</template>
