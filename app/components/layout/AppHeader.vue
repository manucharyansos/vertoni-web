<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from "lucide-vue-next";
import { useCartStore } from "~/stores/cart";
import { useWishlistStore } from "~/stores/wishlist";
import { useUiStore } from "~/stores/ui";
import type { Category, Product } from "~/types";
import {
  buildCategoryTree,
  categoryFallbackImage,
  flattenCategoryTree,
  normalizeList,
} from "~/composables/useCatalog";

const { t, locale, locales, setLocale } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const router = useRouter();
const api = useApi();
const ui = useUiStore();
const cart = useCartStore();
const wishlist = useWishlistStore();
const { syncCart } = useCartSync();
const localeState = useLocaleState();

const megaMenuOpen = ref(false);
const mobileCollectionsOpen = ref(false);
const hoveredRootId = ref<number | null>(null);
const menuProducts = ref<Product[]>([]);
const menuProductsPending = ref(false);
const menuProductCategoryId = ref<number | null>(null);
const headerHovered = ref(false);
const isScrolled = ref(false);
const cartPreviewOpen = ref(false);
const searchOpen = ref(false);
const searchQuery = ref("");
const searchProducts = ref<Product[]>([]);
const searchPending = ref(false);
const searchLoaded = ref(false);

const isHomePage = computed(() => {
  const normalizedPath = route.path.replace(/\/$/, "") || "/";
  return (
    normalizedPath === "/" ||
    normalizedPath === "/ru" ||
    normalizedPath === "/en"
  );
});

const { data: categoriesResponse, refresh: refreshCategories } =
  await useAsyncData(
    () => `header-categories-${locale.value}`,
    () => api("/categories", { query: { locale: locale.value } }),
    { watch: [locale], server: false, lazy: true },
  );

const sortCategory = (a: Category, b: Category) =>
  (a.menu_order ?? 0) - (b.menu_order ?? 0) ||
  (a.sort_order ?? 0) - (b.sort_order ?? 0) ||
  a.name.localeCompare(b.name);

const categoryTree = computed(() =>
  buildCategoryTree(normalizeList<Category>(categoriesResponse.value)),
);
const allNavCategories = computed(() =>
  flattenCategoryTree(categoryTree.value).sort(sortCategory),
);
const categoryMap = computed(
  () => new Map(allNavCategories.value.map((item) => [item.id, item])),
);

const activeDesktopRoot = computed(() => {
  if (!allNavCategories.value.length) return null;
  if (hoveredRootId.value)
    return (
      categoryMap.value.get(hoveredRootId.value) || allNavCategories.value[0]
    );
  return allNavCategories.value[0];
});

const activeParent = computed(() => {
  const active = activeDesktopRoot.value;
  if (!active?.parent_id) return active;
  return categoryMap.value.get(active.parent_id) || active;
});

const activeMenuItems = computed(() => {
  const active = activeDesktopRoot.value;
  if (!active) return [] as Category[];
  if (active.children?.length) return [...active.children].sort(sortCategory);
  if (activeParent.value?.children?.length)
    return [...activeParent.value.children].sort(sortCategory);
  return [active];
});

const activeChildColumns = computed(() => {
  const items = activeMenuItems.value;
  if (!items.length) return [[], []] as Category[][];
  const midpoint = Math.ceil(items.length / 2);
  return [items.slice(0, midpoint), items.slice(midpoint)];
});

const featuredChildCards = computed(() => {
  const cards = activeMenuItems.value.length
    ? activeMenuItems.value
    : activeDesktopRoot.value
      ? [activeDesktopRoot.value]
      : [];
  return cards.slice(0, 3).map((category) => ({
    ...category,
    imageSource:
      category.menu_image ||
      category.home_image ||
      category.image ||
      categoryFallbackImage(category.slug),
  }));
});

const activeProductColumns = computed(() => {
  const items = menuProducts.value;
  if (!items.length) return [[], []] as Product[][];
  const midpoint = Math.ceil(items.length / 2);
  return [items.slice(0, midpoint), items.slice(midpoint)];
});

const productImage = (product: Product) =>
  product.default_image ||
  product.main_image ||
  product.images?.[0]?.url ||
  product.images?.[0]?.image ||
  categoryFallbackImage(activeDesktopRoot.value?.slug);

const featuredProductCards = computed(() =>
  menuProducts.value.slice(0, 4).map((product) => ({
    ...product,
    imageSource: productImage(product),
  })),
);

const cartPreviewItems = computed(() => cart.items.slice(0, 2));
const cartPreviewMoreCount = computed(() =>
  Math.max(cart.items.length - cartPreviewItems.value.length, 0),
);

const formatMenuPrice = (value: string | number | null | undefined) => {
  if (value === null || value === undefined || value === "") return "";
  return String(value) + " ֏";
};

const loadSearchProducts = async () => {
  if (searchLoaded.value || searchPending.value) return;
  searchPending.value = true;

  try {
    const response = await api("/products", {
      query: {
        locale: locale.value,
      },
    });

    searchProducts.value = normalizeList<Product>(response);
    searchLoaded.value = true;
  } catch (error) {
    searchProducts.value = [];
  } finally {
    searchPending.value = false;
  }
};

const filteredSearchResults = computed(() => {
  const needle = searchQuery.value.trim().toLowerCase();
  const list = searchProducts.value;

  if (!needle) return list.slice(0, 6);

  return list
    .filter((product) => {
      const haystack = [
        product.name,
        product.short_description,
        product.category?.name,
        product.sku,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    })
    .slice(0, 6);
});

const toggleSearch = async () => {
  const nextState = !searchOpen.value;
  searchOpen.value = nextState;
  megaMenuOpen.value = false;
  cartPreviewOpen.value = false;

  if (nextState) {
    await loadSearchProducts();
  }
};

const closeSearch = () => {
  searchOpen.value = false;
  searchQuery.value = "";
};

const openSearchResult = async (slug: string) => {
  closeSearch();
  ui.closeMobileMenu();
  await router.push(localePath(`/products/${slug}`));
};

const loadMenuProductsForCategory = async (category: Category) => {
  menuProductCategoryId.value = category.id;
  menuProductsPending.value = true;

  try {
    const response = await api("/products", {
      query: {
        locale: locale.value,
        category_slug: category.slug,
      },
    });

    if (menuProductCategoryId.value === category.id) {
      menuProducts.value = normalizeList<Product>(response);
    }
  } catch (error) {
    if (menuProductCategoryId.value === category.id) menuProducts.value = [];
  } finally {
    if (menuProductCategoryId.value === category.id)
      menuProductsPending.value = false;
  }
};

const activeMenuDescription = computed(() => {
  const active = activeDesktopRoot.value;
  return (
    active?.menu_description ||
    active?.description ||
    activeParent.value?.menu_description ||
    activeParent.value?.description ||
    ""
  );
});

const headerIsActive = computed(
  () =>
    !isHomePage.value ||
    isScrolled.value ||
    headerHovered.value ||
    megaMenuOpen.value ||
    ui.mobileMenuOpen ||
    cartPreviewOpen.value ||
    searchOpen.value,
);

const localeMeta: Record<string, { short: string }> = {
  hy: { short: "HY" },
  ru: { short: "RU" },
  en: { short: "EN" },
};

const currentLocales = computed(() =>
  locales.value.map((item: any) => ({
    code: item.code,
    name: item.name,
    ...(localeMeta[item.code] || { short: item.code.toUpperCase() }),
  })),
);

const navToneClass = computed(() =>
  headerIsActive.value ? "hover:opacity-100" : "text-white/88 hover:text-white",
);

const iconToneClass = computed(() =>
  headerIsActive.value ? "hover:opacity-100" : "text-white/92 hover:text-white",
);

const activeTextStyle = computed(() => ({
  color: "var(--vt-ivory)",
}));

const headerStyle = computed(() => ({
  borderColor: headerIsActive.value ? "var(--vt-line)" : "transparent",
  backgroundColor: headerIsActive.value
    ? "color-mix(in srgb, var(--vt-surface-elevated) 94%, transparent 6%)"
    : "transparent",
  boxShadow: headerIsActive.value ? "var(--vt-shadow-soft)" : "none",
  backdropFilter: headerIsActive.value ? "blur(14px)" : "none",
}));

const localeUnderlineStyle = computed(() => ({
  backgroundColor: headerIsActive.value ? "var(--vt-ivory)" : "#ffffff",
}));

const changeLocale = async (code: string) => {
  localeState.value = code as "hy" | "ru" | "en";
  await setLocale(code);
  ui.closeMobileMenu();
  closeSearch();
};

const setActiveRoot = (root: Category) => {
  hoveredRootId.value = root.id;
  megaMenuOpen.value = true;
  cartPreviewOpen.value = false;
  searchOpen.value = false;
  void loadMenuProductsForCategory(root);
};

const closeHeaderPanels = () => {
  headerHovered.value = false;
  megaMenuOpen.value = false;
  cartPreviewOpen.value = false;
  searchOpen.value = false;
};

const closeMenu = () => {
  ui.closeMobileMenu();
};

const toggleMenu = () => {
  ui.toggleMobileMenu();
};

const onScroll = () => {
  if (!import.meta.client) return;
  isScrolled.value = window.scrollY > 24;
};

onMounted(() => {
  cart.init();
  wishlist.init();
  syncCart();
  onScroll();
  if (import.meta.client)
    window.addEventListener("scroll", onScroll, { passive: true });
});

watch(
  () => route.fullPath,
  () => {
    ui.closeMobileMenu();
    megaMenuOpen.value = false;
    cartPreviewOpen.value = false;
    searchOpen.value = false;
  },
);

watch(
  () => ui.mobileMenuOpen,
  (open) => {
    if (!import.meta.client) return;
    document.body.style.overflow = open ? "hidden" : "";
  },
);

watch(locale, async () => {
  await refreshCategories();
  await syncCart();
  searchLoaded.value = false;
  searchProducts.value = [];
  if (activeDesktopRoot.value && megaMenuOpen.value) {
    void loadMenuProductsForCategory(activeDesktopRoot.value);
  }
  if (searchOpen.value) {
    await loadSearchProducts();
  }
});

onBeforeUnmount(() => {
  if (!import.meta.client) return;
  document.body.style.overflow = "";
  window.removeEventListener("scroll", onScroll);
});
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition-all duration-300"
    :style="headerStyle"
    @mouseenter="headerHovered = true"
    @mouseleave="closeHeaderPanels"
  >
    <div>
      <div class="hidden lg:block">
        <div
          class="grid min-h-[68px] grid-cols-[1fr_auto_1fr] items-center gap-10 px-6 pt-2 xl:px-12"
        >
          <div
            class="flex items-center gap-7"
            :style="headerIsActive ? activeTextStyle : undefined"
          >
            <button
              v-for="item in currentLocales"
              :key="item.code"
              type="button"
              class="relative pb-1 text-[12px] uppercase tracking-[0.24em] transition-colors duration-300"
              :class="[navToneClass, locale === item.code ? 'font-medium' : '']"
              :style="headerIsActive ? activeTextStyle : undefined"
              @click="changeLocale(item.code)"
            >
              {{ item.short }}
              <span
                class="absolute inset-x-0 -bottom-0.5 h-px origin-center transition-transform duration-300"
                :class="locale === item.code ? 'scale-x-100' : 'scale-x-0'"
                :style="
                  locale === item.code
                    ? localeUnderlineStyle
                    : { backgroundColor: 'transparent' }
                "
              />
            </button>
          </div>

          <NuxtLink
            :to="localePath('/')"
            class="flex items-center justify-center text-center"
            aria-label="Vertoni"
          >
            <img
              src="/images/vertoni-logo.png"
              alt="Vertoni"
              class="h-[58px] w-[58px] object-contain transition duration-300 xl:h-[64px] xl:w-[64px]"
              :class="
                headerIsActive
                  ? ''
                  : 'drop-shadow-[0_4px_16px_rgba(0,0,0,0.55)]'
              "
            />
          </NuxtLink>

          <div class="flex items-center justify-end gap-2">
            <button
              type="button"
              class="header-icon-link inline-flex h-10 w-10 items-center justify-center"
              :class="iconToneClass"
              :style="headerIsActive ? activeTextStyle : undefined"
              :aria-label="t('header.search')"
              @click="toggleSearch"
            >
              <Search class="h-[22px] w-[22px] stroke-[1.7]" />
            </button>

            <NuxtLink
              :to="localePath('/wishlist')"
              class="header-icon-link relative inline-flex h-10 w-10 items-center justify-center"
              :class="iconToneClass"
              :style="headerIsActive ? activeTextStyle : undefined"
              :aria-label="t('header.wishlist')"
              @click="closeHeaderPanels"
            >
              <Heart class="h-[21px] w-[21px] stroke-[1.7]" />
              <span
                v-if="wishlist.count > 0"
                class="absolute -right-1 top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-semibold"
                :style="{
                  backgroundColor: 'var(--vt-ivory)',
                  color: 'var(--vt-bg)',
                }"
              >
                {{ wishlist.count }}
              </span>
            </NuxtLink>

            <div
              class="relative"
              @mouseenter="cartPreviewOpen = true"
              @mouseleave="cartPreviewOpen = false"
            >
              <NuxtLink
                :to="localePath('/cart')"
                class="header-icon-link relative inline-flex h-10 w-10 items-center justify-center"
                :class="iconToneClass"
                :style="headerIsActive ? activeTextStyle : undefined"
                :aria-label="t('cart.label')"
              >
                <ShoppingBag class="h-[22px] w-[22px] stroke-[1.7]" />
                <span
                  v-if="cart.count > 0"
                  class="absolute -right-1 top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-semibold"
                  :style="{
                    backgroundColor: 'var(--vt-ivory)',
                    color: 'var(--vt-bg)',
                  }"
                >
                  {{ cart.count }}
                </span>
              </NuxtLink>

              <Transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="opacity-0 translate-y-2"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition duration-150 ease-in"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 translate-y-2"
              >
                <div
                  v-if="cartPreviewOpen"
                  class="absolute right-0 top-[calc(100%+14px)] z-40 w-[380px] rounded-[16px] border p-5"
                  :style="{
                    borderColor: 'var(--vt-line)',
                    backgroundColor: 'var(--vt-surface-elevated)',
                    boxShadow: 'var(--vt-shadow-luxury)',
                  }"
                >
                  <div
                    class="flex items-center justify-between border-b pb-4"
                    :style="{ borderColor: 'var(--vt-line)' }"
                  >
                    <h3
                      class="text-[17px] font-medium"
                      :style="{ color: 'var(--vt-ivory)' }"
                    >
                      {{ t("miniCart.title") }}
                    </h3>
                    <span class="text-sm" :style="{ color: 'var(--vt-muted)' }"
                      >{{ cart.count }} {{ t("miniCart.items") }}</span
                    >
                  </div>

                  <div v-if="cart.isEmpty" class="py-8 text-center">
                    <div class="text-sm" :style="{ color: 'var(--vt-muted)' }">
                      {{ t("cartPage.empty") }}
                    </div>
                    <NuxtLink
                      :to="localePath('/shop')"
                      class="mt-5 inline-flex items-center justify-center border px-5 py-3 text-sm"
                      :style="{
                        borderColor: 'var(--vt-line)',
                        color: 'var(--vt-ivory)',
                      }"
                    >
                      {{ t("cartPage.continueShopping") }}
                    </NuxtLink>
                  </div>

                  <template v-else>
                    <div class="space-y-4 py-5">
                      <div
                        v-for="item in cartPreviewItems"
                        :key="`${item.product_id}-${item.variant_id ?? 'base'}-preview`"
                        class="grid grid-cols-[96px_1fr] gap-4"
                      >
                        <NuxtLink
                          :to="localePath(`/products/${item.slug}`)"
                          class="block h-24 overflow-hidden rounded-[6px]"
                          :style="{ backgroundColor: 'var(--vt-soft)' }"
                        >
                          <img
                            v-if="item.image"
                            :src="item.image"
                            :alt="item.name"
                            class="h-full w-full object-cover"
                          />
                        </NuxtLink>
                        <div class="min-w-0">
                          <NuxtLink
                            :to="localePath(`/products/${item.slug}`)"
                            class="line-clamp-2 text-[15px] leading-6"
                            :style="{ color: 'var(--vt-ivory)' }"
                          >
                            {{ item.name }}
                          </NuxtLink>
                          <div
                            class="mt-2 text-[14px]"
                            :style="{ color: 'var(--vt-ivory)' }"
                          >
                            {{ formatMenuPrice(item.price) }}
                          </div>
                          <div
                            class="mt-2 space-y-1 text-sm"
                            :style="{ color: 'var(--vt-muted)' }"
                          >
                            <div v-if="item.color">
                              {{ t("cartPage.color") }}: {{ item.color }}
                            </div>
                            <div v-if="item.size">
                              {{ t("cartPage.size") }}: {{ item.size }}
                            </div>
                            <div>
                              {{ t("miniCart.quantity") }}: {{ item.quantity }}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      class="border-t pt-4"
                      :style="{ borderColor: 'var(--vt-line)' }"
                    >
                      <div
                        class="flex items-center justify-between text-[15px]"
                      >
                        <span :style="{ color: 'var(--vt-muted)' }">{{
                          t("cartPage.total")
                        }}</span>
                        <span
                          class="text-[18px] font-medium"
                          :style="{ color: 'var(--vt-ivory)' }"
                          >{{ formatMenuPrice(cart.subtotal) }}</span
                        >
                      </div>

                      <div class="mt-4 grid gap-3">
                        <NuxtLink
                          :to="localePath('/checkout')"
                          class="inline-flex min-h-[48px] items-center justify-center px-5 text-sm"
                          :style="{
                            backgroundColor: '#16120f',
                            color: '#f8f3ed',
                          }"
                        >
                          {{ t("cartPage.checkout") }}
                        </NuxtLink>
                        <NuxtLink
                          :to="localePath('/cart')"
                          class="inline-flex min-h-[48px] items-center justify-center border px-5 text-sm"
                          :style="{
                            borderColor: 'var(--vt-line-strong)',
                            color: 'var(--vt-ivory)',
                          }"
                        >
                          {{ t("miniCart.viewCart") }}
                        </NuxtLink>
                      </div>

                      <div
                        v-if="cartPreviewMoreCount > 0"
                        class="mt-4 text-center"
                      >
                        <NuxtLink
                          :to="localePath('/cart')"
                          class="border-b pb-0.5 text-sm"
                          :style="{
                            borderColor: 'var(--vt-line-strong)',
                            color: 'var(--vt-muted)',
                          }"
                        >
                          {{
                            t("miniCart.showMore", {
                              count: cartPreviewMoreCount,
                            })
                          }}
                        </NuxtLink>
                      </div>
                    </div>
                  </template>
                </div>
              </Transition>
            </div>
          </div>
        </div>

        <div class="relative px-6 pb-3.5 xl:px-12">
          <nav
            class="mx-auto flex max-w-[1640px] flex-wrap items-center justify-center gap-x-7 gap-y-2 whitespace-nowrap xl:gap-x-10"
          >
            <NuxtLink
              v-for="root in allNavCategories"
              :key="root.id"
              :to="localePath(`/shop/${root.slug}`)"
              class="header-nav-item cursor-pointer text-[13px] uppercase tracking-[0.16em] transition-colors duration-300 xl:text-[14px]"
              :class="[navToneClass]"
              :style="headerIsActive ? activeTextStyle : undefined"
              @mouseenter="setActiveRoot(root)"
              @focus="setActiveRoot(root)"
            >
              {{ root.menu_title || root.name }}
              <span
                class="absolute inset-x-0 -bottom-[7px] h-[2px] origin-center transition-all duration-300"
                :class="
                  hoveredRootId === root.id && megaMenuOpen
                    ? 'scale-x-100'
                    : 'scale-x-0'
                "
                :style="{
                  backgroundColor: headerIsActive
                    ? 'var(--vt-ivory)'
                    : '#ffffff',
                }"
              />
            </NuxtLink>
          </nav>

          <Transition
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="-translate-y-5 opacity-0"
            enter-to-class="translate-y-0 opacity-100"
            leave-active-class="transition duration-180 ease-in"
            leave-from-class="translate-y-0 opacity-100"
            leave-to-class="-translate-y-4 opacity-0"
          >
            <div
              v-if="megaMenuOpen && activeDesktopRoot"
              class="absolute inset-x-0 top-[calc(100%+1px)] border-t"
              :style="{
                borderColor: 'var(--vt-line)',
                backgroundColor: 'var(--vt-surface-elevated)',
                boxShadow: 'var(--vt-shadow-soft)',
              }"
            >
              <div
                class="mx-auto grid max-w-[1460px] grid-cols-[minmax(290px,0.8fr)_minmax(720px,1.35fr)] gap-12 px-6 py-8 xl:py-10"
              >
                <div>
                  <p
                    class="text-[11px] uppercase tracking-[0.32em]"
                    :style="{ color: 'var(--vt-muted)' }"
                  >
                    {{
                      activeParent?.menu_title ||
                      activeParent?.name ||
                      activeDesktopRoot.name
                    }}
                  </p>
                  <div
                    v-if="activeMenuDescription"
                    class="mt-5 max-w-[390px] text-[14px] leading-7"
                    :style="{ color: 'var(--vt-muted)' }"
                  >
                    {{ activeMenuDescription }}
                  </div>

                  <div
                    v-if="menuProductsPending"
                    class="mt-8 text-[13px] uppercase tracking-[0.22em]"
                    :style="{ color: 'var(--vt-muted)' }"
                  >
                    {{ t("common.loading") }}
                  </div>

                  <div
                    v-else-if="menuProducts.length"
                    class="mt-7 grid max-h-[360px] grid-cols-2 gap-x-9 gap-y-2 overflow-y-auto pr-3"
                  >
                    <div
                      v-for="(column, index) in activeProductColumns"
                      :key="'product-column-' + index"
                      class="space-y-2"
                    >
                      <NuxtLink
                        v-for="product in column"
                        :key="product.id"
                        :to="localePath('/products/' + product.slug)"
                        class="group block text-[15px] leading-8 transition"
                        :style="{ color: 'var(--vt-ivory-soft)' }"
                      >
                        <span
                          class="inline-flex items-center gap-2 border-b border-transparent group-hover:border-[color:var(--vt-ivory-soft)]"
                        >
                          <span>{{ product.name }}</span>
                        </span>
                      </NuxtLink>
                    </div>
                  </div>

                  <div
                    v-else-if="activeMenuItems.length"
                    class="mt-7 grid grid-cols-2 gap-x-10 gap-y-2"
                  >
                    <div
                      v-for="(column, index) in activeChildColumns"
                      :key="'category-column-' + index"
                      class="space-y-2"
                    >
                      <NuxtLink
                        v-for="child in column"
                        :key="child.id"
                        :to="localePath('/shop/' + child.slug)"
                        class="group block text-[16px] leading-8 transition"
                        :style="{ color: 'var(--vt-ivory-soft)' }"
                      >
                        <span
                          class="inline-flex items-center gap-2 border-b border-transparent group-hover:border-[color:var(--vt-ivory-soft)]"
                        >
                          <span>{{ child.menu_title || child.name }}</span>
                        </span>
                      </NuxtLink>
                    </div>
                  </div>

                  <div
                    v-else
                    class="mt-8 text-[13px] uppercase tracking-[0.22em]"
                    :style="{ color: 'var(--vt-muted)' }"
                  >
                    {{ t("common.noProducts") }}
                  </div>
                </div>

                <div v-if="menuProducts.length" class="grid grid-cols-4 gap-5">
                  <NuxtLink
                    v-for="card in featuredProductCards"
                    :key="card.id"
                    :to="localePath('/products/' + card.slug)"
                    class="group text-center"
                  >
                    <div
                      class="overflow-hidden bg-[color:var(--vt-surface-soft)]"
                    >
                      <img
                        :src="card.imageSource"
                        :alt="card.name"
                        class="h-[250px] w-full object-cover transition duration-500 group-hover:scale-[1.035]"
                      />
                    </div>
                    <div
                      class="pt-4 text-[15px] transition group-hover:opacity-80"
                      :style="{ color: 'var(--vt-ivory)' }"
                    >
                      {{ card.name }}
                    </div>
                    <div
                      v-if="formatMenuPrice(card.display_price || card.price)"
                      class="pt-1 text-[13px]"
                      :style="{ color: 'var(--vt-muted)' }"
                    >
                      {{ formatMenuPrice(card.display_price || card.price) }}
                    </div>
                  </NuxtLink>
                </div>

                <div v-else class="grid grid-cols-3 gap-5">
                  <NuxtLink
                    v-for="card in featuredChildCards"
                    :key="card.id"
                    :to="localePath('/shop/' + card.slug)"
                    class="group text-center"
                  >
                    <div
                      class="overflow-hidden bg-[color:var(--vt-surface-soft)]"
                    >
                      <img
                        :src="card.imageSource"
                        :alt="card.name"
                        class="h-[260px] w-full object-cover transition duration-500 group-hover:scale-[1.035]"
                      />
                    </div>
                    <div
                      class="pt-4 text-[16px] transition group-hover:opacity-80"
                      :style="{ color: 'var(--vt-ivory)' }"
                    >
                      {{ card.menu_title || card.name }}
                    </div>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <div
        class="grid min-h-[60px] grid-cols-[1fr_auto_1fr] items-center gap-2 border-b px-3 lg:hidden"
        :style="{
          borderColor: 'var(--vt-line)',
          backgroundColor: 'color-mix(in srgb, var(--vt-surface-elevated) 96%, transparent 4%)',
          color: 'var(--vt-ivory)',
          backdropFilter: 'blur(12px)',
        }"
      >
        <div class="flex justify-start">
          <button
            type="button"
            class="inline-flex h-11 w-11 items-center justify-center transition-all duration-300"
            :style="activeTextStyle"
            :aria-label="ui.mobileMenuOpen ? t('common.close') : t('common.menu')"
            @click="toggleMenu"
          >
            <Menu v-if="!ui.mobileMenuOpen" class="h-5 w-5" />
            <X v-else class="h-5 w-5" />
          </button>
        </div>

        <NuxtLink
          :to="localePath('/')"
          class="inline-flex h-[52px] w-[52px] items-center justify-center"
          aria-label="Vertoni"
          @click="closeHeaderPanels"
        >
          <img
            src="/images/vertoni-logo.png"
            alt="Vertoni"
            class="h-[46px] w-[46px] object-contain transition duration-300"
          />
        </NuxtLink>

        <div class="flex items-center justify-end gap-0.5">
          <button
            type="button"
            class="inline-flex h-10 w-9 items-center justify-center transition-all duration-300"
            :style="activeTextStyle"
            :aria-label="t('header.search')"
            @click="toggleSearch"
          >
            <Search class="h-[18px] w-[18px]" />
          </button>
          <NuxtLink
            :to="localePath('/wishlist')"
            class="relative inline-flex h-10 w-9 items-center justify-center transition-all duration-300"
            :style="activeTextStyle"
            :aria-label="t('header.wishlist')"
            @click="closeHeaderPanels"
          >
            <Heart class="h-[18px] w-[18px]" />
            <span
              v-if="wishlist.count > 0"
              class="absolute right-0 top-0 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-semibold leading-none"
              :style="{
                backgroundColor: 'var(--vt-ivory)',
                color: 'var(--vt-bg)',
              }"
            >
              {{ wishlist.count }}
            </span>
          </NuxtLink>
          <NuxtLink
            :to="localePath('/cart')"
            class="relative inline-flex h-10 w-9 items-center justify-center transition-all duration-300"
            :style="activeTextStyle"
            :aria-label="t('cart.label')"
            @click="closeHeaderPanels"
          >
            <ShoppingBag class="h-[18px] w-[18px]" />
            <span
              v-if="cart.count > 0"
              class="absolute right-0 top-0 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-semibold leading-none"
              :style="{
                backgroundColor: 'var(--vt-ivory)',
                color: 'var(--vt-bg)',
              }"
            >
              {{ cart.count }}
            </span>
          </NuxtLink>
        </div>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-220 ease-out"
      enter-from-class="-translate-y-3 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-160 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div
        v-if="searchOpen"
        class="border-t"
        :style="{
          borderColor: 'var(--vt-line)',
          backgroundColor: 'var(--vt-surface-elevated)',
        }"
      >
        <div class="mx-auto w-full max-w-[1460px] px-3 py-4 sm:px-6 lg:px-8">
          <div
            class="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"
          >
            <div
              class="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] overflow-hidden border"
              :style="{ borderColor: 'var(--vt-line)' }"
            >
              <input
                v-model="searchQuery"
                type="search"
                :placeholder="t('common.searchProducts')"
                class="min-h-[48px] min-w-0 border-0 bg-transparent px-4 text-sm outline-none lg:min-h-[52px]"
                :style="{ color: 'var(--vt-ivory)' }"
                @keydown.esc="closeSearch"
              />
              <button
                type="button"
                class="inline-flex min-h-[48px] items-center justify-center border-l px-4 lg:min-h-[52px]"
                :style="{
                  borderColor: 'var(--vt-line)',
                  color: 'var(--vt-muted)',
                }"
                @click="closeSearch"
              >
                <X class="h-4 w-4" />
              </button>
            </div>

            <NuxtLink
              :to="localePath('/shop')"
              class="inline-flex min-h-[48px] items-center justify-center border px-5 text-sm lg:min-h-[52px]"
              :style="{
                borderColor: 'var(--vt-line)',
                color: 'var(--vt-ivory)',
              }"
              @click="closeSearch"
            >
              {{ t("common.viewAll") }}
            </NuxtLink>
          </div>

          <div class="mt-4">
            <div
              v-if="searchPending"
              class="py-6 text-sm"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ t("common.loading") }}
            </div>

            <div
              v-else-if="filteredSearchResults.length"
              class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
            >
              <button
                v-for="product in filteredSearchResults"
                :key="`header-search-${product.id}`"
                type="button"
                class="grid min-w-0 grid-cols-[72px_minmax(0,1fr)] gap-3 border p-3 text-left transition hover:opacity-90"
                :style="{
                  borderColor: 'var(--vt-line)',
                  backgroundColor: 'var(--vt-surface)',
                }"
                @click="openSearchResult(product.slug)"
              >
                <div class="h-[82px] overflow-hidden bg-[color:var(--vt-soft)]">
                  <img
                    :src="productImage(product)"
                    :alt="product.name"
                    class="h-full w-full object-cover"
                  />
                </div>
                <div class="min-w-0">
                  <div
                    class="line-clamp-2 text-[14px] leading-6"
                    :style="{ color: 'var(--vt-ivory)' }"
                  >
                    {{ product.name }}
                  </div>
                  <div
                    v-if="product.category?.name"
                    class="mt-1 text-[11px] uppercase tracking-[0.16em]"
                    :style="{ color: 'var(--vt-muted)' }"
                  >
                    {{ product.category.name }}
                  </div>
                  <div
                    class="mt-2 text-sm"
                    :style="{ color: 'var(--vt-gold-soft)' }"
                  >
                    {{
                      formatMenuPrice(product.display_price || product.price)
                    }}
                  </div>
                </div>
              </button>
            </div>

            <div
              v-else
              class="py-6 text-sm"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ t("common.noProductsSelectedFilters") }}
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="ui.mobileMenuOpen"
        class="border-t lg:hidden"
        :style="{
          borderColor: 'var(--vt-line)',
          backgroundColor: 'var(--vt-surface-elevated)',
          boxShadow: 'var(--vt-shadow-soft)',
        }"
      >
        <div
          class="container-shell space-y-5 py-5"
          :style="{ color: 'var(--vt-ivory)' }"
        >
          <div class="flex items-center justify-between">
            <div
              class="text-[11px] uppercase tracking-[0.24em]"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ t("common.language") }}
            </div>
            <div class="grid grid-cols-3 gap-2">
              <button
                v-for="item in currentLocales"
                :key="item.code"
                type="button"
                class="rounded-full border px-3 py-2 text-xs"
                :style="{
                  borderColor: 'var(--vt-line)',
                  color: 'var(--vt-ivory)',
                }"
                @click="changeLocale(item.code)"
              >
                {{ item.short }}
              </button>
            </div>
          </div>

          <div class="border-y" :style="{ borderColor: 'var(--vt-line)' }">
            <NuxtLink
              v-for="root in allNavCategories"
              :key="root.id"
              :to="localePath(`/shop/${root.slug}`)"
              class="flex min-h-[48px] items-center justify-between border-b py-3 text-[13px] uppercase tracking-[0.18em] last:border-b-0"
              :style="{
                borderColor: 'var(--vt-line)',
                color: 'var(--vt-ivory)',
              }"
              @click="closeMenu"
            >
              <span>{{ root.menu_title || root.name }}</span>
              <span
                class="text-xl leading-none"
                :style="{ color: 'var(--vt-muted)' }"
                >›</span
              >
            </NuxtLink>
          </div>

          <nav
            class="grid gap-0 border-b text-[13px] uppercase tracking-[0.18em]"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <NuxtLink
              :to="localePath('/shop')"
              class="flex min-h-[48px] items-center justify-between border-b py-3"
              :style="{ borderColor: 'var(--vt-line)' }"
              @click="closeMenu"
            >
              <span>{{ t("nav.shop") }}</span
              ><span class="text-xl" :style="{ color: 'var(--vt-muted)' }"
                >›</span
              >
            </NuxtLink>
            <NuxtLink
              :to="localePath('/custom-order')"
              class="flex min-h-[48px] items-center justify-between border-b py-3"
              :style="{ borderColor: 'var(--vt-line)' }"
              @click="closeMenu"
            >
              <span>{{ t("common.bespokeRequest") }}</span
              ><span class="text-xl" :style="{ color: 'var(--vt-muted)' }"
                >›</span
              >
            </NuxtLink>
            <NuxtLink
              :to="localePath('/wishlist')"
              class="flex min-h-[48px] items-center justify-between border-b py-3"
              :style="{ borderColor: 'var(--vt-line)' }"
              @click="closeMenu"
            >
              <span>{{ t("header.wishlist") }}</span>
              <span class="text-xl" :style="{ color: 'var(--vt-muted)' }">›</span>
            </NuxtLink>
            <NuxtLink
              :to="localePath('/contact')"
              class="flex min-h-[48px] items-center justify-between py-3"
              @click="closeMenu"
            >
              <span>{{ t("nav.contact") }}</span
              ><span class="text-xl" :style="{ color: 'var(--vt-muted)' }"
                >›</span
              >
            </NuxtLink>
          </nav>
        </div>
      </div>
    </Transition>
  </header>
</template>
