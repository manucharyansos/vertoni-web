<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { Heart } from "lucide-vue-next";
import { useWishlistStore } from "~/stores/wishlist";
import { useNotificationsStore } from "~/stores/notifications";

type ProductImage = {
  id?: number;
  url?: string;
  image?: string;
};

type ProductVariant = {
  color?: string | null;
};

const props = defineProps<{
  context?: "default" | "home" | "catalog";
  product: {
    id: number;
    name: string;
    slug: string;
    price?: string | number | null;
    old_price?: string | number | null;
    display_price?: string | number | null;
    display_old_price?: string | number | null;
    main_image?: string | null;
    default_image?: string | null;
    images?: ProductImage[] | string[] | null;
    available_colors?: string[] | null;
    variants?: ProductVariant[] | null;
    color_count?: number | null;
    is_featured?: boolean;
  };
}>();

const { t, locale } = useI18n();
const localePath = useLocalePath();
const wishlist = useWishlistStore();
const notifications = useNotificationsStore();
const isHomeContext = computed(() => props.context === "home");
const isCatalogContext = computed(
  () =>
    props.context === "catalog" ||
    props.context === undefined ||
    props.context === "default",
);

const activeIndex = ref(0);
let hoverInterval: ReturnType<typeof setInterval> | null = null;

const gallery = computed(() => {
  const raw = props.product.images || [];

  const normalized = raw
    .map((item) => {
      if (typeof item === "string") return item;
      return item?.url || item?.image || "";
    })
    .filter(Boolean);

  const primary = props.product.default_image || props.product.main_image || "";

  if (primary && !normalized.includes(primary)) {
    return [primary, ...normalized];
  }

  return normalized.length ? normalized : primary ? [primary] : [];
});

const currentImage = computed(() => gallery.value[activeIndex.value] || "");
const hasMultipleImages = computed(() => gallery.value.length > 1);

const colorNames = computed(() => {
  const fromProduct = props.product.available_colors || [];
  const fromVariants = (props.product.variants || [])
    .map((variant) => variant.color)
    .filter(Boolean) as string[];
  const unique = [
    ...new Set([...fromProduct, ...fromVariants].filter(Boolean)),
  ];
  return unique.slice(0, 5);
});

const swatchCount = computed(
  () =>
    props.product.color_count ||
    colorNames.value.length ||
    (hasMultipleImages.value ? gallery.value.length : 0),
);

const colorDictionary: Record<string, string> = {
  black: "#1a1714",
  white: "#f4f0e9",
  ivory: "#f3eadc",
  beige: "#c9ad8d",
  brown: "#6a442b",
  cognac: "#9a6239",
  tan: "#b27a45",
  navy: "#1e2d44",
  blue: "#334f7d",
  grey: "#77716a",
  gray: "#77716a",
  red: "#7d1f1f",
  green: "#3e5337",
  սև: "#1a1714",
  սպիտակ: "#f4f0e9",
  շագանակագույն: "#6a442b",
  կապույտ: "#334f7d",
  մոխրագույն: "#77716a",
  կարմիր: "#7d1f1f",
  կանաչ: "#3e5337",
  черный: "#1a1714",
  чёрный: "#1a1714",
  белый: "#f4f0e9",
  коричневый: "#6a442b",
  синий: "#334f7d",
  серый: "#77716a",
  красный: "#7d1f1f",
  зеленый: "#3e5337",
  зелёный: "#3e5337",
};

const swatchStyle = (name: string, index: number) => {
  const normalized = name.trim().toLowerCase();
  const backgroundColor = normalized.startsWith("#")
    ? normalized
    : colorDictionary[normalized] ||
      ["#1c1917", "#6f4d32", "#b7afa3", "#233754", "#7f7a72"][index % 5];
  return {
    backgroundColor,
    borderColor:
      backgroundColor === "#f4f0e9" || backgroundColor === "#f3eadc"
        ? "var(--vt-line-strong)"
        : "transparent",
  };
};

const fallbackSwatches = computed(() =>
  Array.from({ length: Math.min(swatchCount.value, 5) }),
);

const formatPrice = (price: string | number | null | undefined) => {
  if (price === null || price === undefined || price === "") return "";
  const value = String(price);
  if (value.includes("֏") || value.includes("$") || value.includes("€"))
    return value;
  return `${value} ֏`;
};

const colorLabel = computed(() => {
  if (!swatchCount.value) return "";
  if (locale.value === "hy") return `${swatchCount.value} գույն`;
  if (locale.value === "ru")
    return `${swatchCount.value} ${swatchCount.value === 1 ? "цвет" : "цвета"}`;
  return `${swatchCount.value} ${swatchCount.value === 1 ? "colour" : "colours"}`;
});

const isWishlisted = computed(() => wishlist.has(props.product.id));

const toggleWishlist = () => {
  const wasWishlisted = wishlist.has(props.product.id);

  wishlist.toggle({
    id: props.product.id,
    name: props.product.name,
    slug: props.product.slug,
    image:
      gallery.value[0] ||
      props.product.default_image ||
      props.product.main_image ||
      null,
    price: props.product.display_price ?? props.product.price ?? null,
  });

  notifications.success(
    wasWishlisted ? t("notifications.wishlistRemoved") : t("notifications.wishlistAdded"),
    props.product.name,
  );
};

const nextImage = () => {
  if (!gallery.value.length) return;
  activeIndex.value = (activeIndex.value + 1) % gallery.value.length;
};

const startHoverPreview = () => {
  if (!hasMultipleImages.value) return;
  stopHoverPreview();
  hoverInterval = setInterval(() => {
    nextImage();
  }, 1300);
};

const stopHoverPreview = () => {
  if (hoverInterval) {
    clearInterval(hoverInterval);
    hoverInterval = null;
  }
};

watch(
  () => props.product.id,
  () => {
    activeIndex.value = 0;
  },
);

onMounted(() => {
  wishlist.init();
});

onBeforeUnmount(() => {
  stopHoverPreview();
});
</script>

<template>
  <NuxtLink
    :to="localePath(`/products/${product.slug}`)"
    class="group block h-full"
    @mouseenter="startHoverPreview"
    @mouseleave="stopHoverPreview"
  >
    <article
      class="h-full"
      :style="{ backgroundColor: 'transparent', color: 'var(--vt-ivory)' }"
    >
      <div
        class="relative overflow-hidden"
        :class="isHomeContext ? 'aspect-[1.04/1]' : 'aspect-[1.02/1]'"
        :style="{ backgroundColor: 'var(--vt-surface-soft)' }"
      >
        <button
          type="button"
          class="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border opacity-90 backdrop-blur transition hover:scale-105"
          :style="{
            borderColor: isWishlisted ? 'var(--vt-gold)' : 'var(--vt-line)',
            backgroundColor: 'rgba(10, 8, 6, 0.62)',
            color: isWishlisted ? 'var(--vt-gold-soft)' : 'var(--vt-ivory)',
          }"
          :aria-label="t('wishlist.toggle')"
          @click.prevent.stop="toggleWishlist"
        >
          <Heart
            class="h-4 w-4"
            :fill="isWishlisted ? 'currentColor' : 'none'"
          />
        </button>

        <img
          v-if="currentImage"
          :src="currentImage"
          :alt="product.name"
          class="h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.045]"
        />

        <div
          v-else
          class="flex h-full items-center justify-center text-[11px] uppercase tracking-[0.20em]"
          :style="{ color: 'var(--vt-muted)' }"
        >
          {{ t("common.noImage") }}
        </div>
      </div>

      <div class="px-3 pb-7 pt-4 text-center md:px-4 md:pt-5">
        <div class="mb-3 flex min-h-[14px] items-center justify-center gap-1.5">
          <template v-if="colorNames.length">
            <span
              v-for="(color, index) in colorNames"
              :key="color + index"
              class="inline-block h-[7px] w-[7px] border"
              :style="swatchStyle(color, index)"
              :title="color"
            />
          </template>

          <template v-else-if="swatchCount">
            <span
              v-for="(_, index) in fallbackSwatches"
              :key="index"
              class="inline-block h-[7px] w-[7px]"
              :style="{
                backgroundColor:
                  index === 0 ? 'var(--vt-ivory)' : 'var(--vt-muted)',
                opacity: 1 - index * 0.12,
              }"
            />
          </template>
        </div>

        <p
          v-if="swatchCount && isCatalogContext"
          class="mb-2 text-[10px] uppercase tracking-[0.22em]"
          :style="{ color: 'var(--vt-muted)' }"
        >
          {{ colorLabel }}
        </p>

        <h3
          class="mx-auto line-clamp-2 max-w-[360px] font-light leading-[1.45] tracking-[0.035em]"
          :class="
            isHomeContext
              ? 'min-h-[48px] text-[18px]'
              : 'min-h-[42px] text-[14px] md:text-[15px]'
          "
          :style="{ color: 'var(--vt-ivory)' }"
        >
          {{ product.name }}
        </h3>

        <div class="mt-2 flex items-center justify-center gap-3">
          <span
            class="text-[13px] tracking-[0.03em] md:text-[14px]"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ formatPrice(product.display_price ?? product.price) }}
          </span>

          <span
            v-if="product.display_old_price || product.old_price"
            class="text-[12px] line-through"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ formatPrice(product.display_old_price ?? product.old_price) }}
          </span>
        </div>
      </div>
    </article>
  </NuxtLink>
</template>
