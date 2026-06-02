<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();

const props = defineProps<{
  banners: Array<{
    id: number;
    title: string | null;
    subtitle: string | null;
    button_text: string | null;
    button_link?: string | null;
    link?: string | null;
    image: string | null;
    video?: string | null;
    media?: string | null;
    media_type?: "image" | "video" | string | null;
  }>;
}>();

const primaryBanner = computed(() => props.banners[0] || null);
const secondaryBanners = computed(() => props.banners.slice(1, 3));

const failedVideoKeys = ref<Set<string>>(new Set());

const bannerVideoKey = (banner: any) =>
  `${banner?.id || banner?.title || 'banner'}:${banner?.video || banner?.media || ''}`;

const markVideoFailed = (banner: any) => {
  const next = new Set(failedVideoKeys.value);
  next.add(bannerVideoKey(banner));
  failedVideoKeys.value = next;
};

const isVideoBanner = (banner: any) =>
  (banner?.media_type === "video" || !!banner?.video) &&
  !failedVideoKeys.value.has(bannerVideoKey(banner));
const getVideoSource = (banner: any) =>
  banner?.video || (banner?.media_type === "video" ? banner?.media : null);
const getImageSource = (banner: any) =>
  banner?.image || (banner?.media_type === "image" ? banner?.media : null);
const getLink = (banner: {
  button_link?: string | null;
  link?: string | null;
}) => banner.button_link || banner.link || null;
</script>

<template>
  <section
    v-if="primaryBanner"
    class="w-full border-b border-[color:var(--vt-line)]"
  >
    <article
      class="group relative min-h-screen overflow-hidden bg-[color:var(--vt-surface-soft)]"
    >
      <video
        v-if="isVideoBanner(primaryBanner) && getVideoSource(primaryBanner)"
        :src="getVideoSource(primaryBanner) || undefined"
        class="absolute inset-0 h-full w-full object-cover"
        :poster="getImageSource(primaryBanner) || undefined"
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        @error="markVideoFailed(primaryBanner)"
      />

      <img
        v-else-if="getImageSource(primaryBanner)"
        :src="getImageSource(primaryBanner) || undefined"
        :alt="primaryBanner.title || 'Banner'"
        class="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.02]"
      />

      <div
        class="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,8,7,0.18)_0%,rgba(9,8,7,0.20)_18%,rgba(9,8,7,0.28)_60%,rgba(9,8,7,0.52)_100%)]"
      />

      <div
        class="relative z-10 flex min-h-screen items-end justify-center px-6 pb-14 pt-[calc(var(--vt-header-height)+3rem)] sm:px-10 lg:px-16 xl:px-24"
      >
        <div class="max-w-[920px] text-center text-white">
          <div
            class="mb-6 text-[11px] uppercase tracking-[0.42em] text-white/78"
          >
            Maison VERTONI
          </div>

          <h1
            class="luxury-serif text-5xl leading-[0.95] sm:text-6xl lg:text-7xl xl:text-[6.4rem]"
          >
            <NuxtLink
              v-if="primaryBanner.title && getLink(primaryBanner)"
              :to="getLink(primaryBanner) || localePath('/')"
              class="hover:text-white/90"
            >
              {{ primaryBanner.title }}
            </NuxtLink>

            <template v-else>
              {{ primaryBanner.title || t("hero.title1") }}
            </template>
          </h1>

          <p
            v-if="primaryBanner.subtitle"
            class="mx-auto mt-7 max-w-[700px] text-base leading-7 text-white/80 sm:text-lg"
          >
            {{ primaryBanner.subtitle }}
          </p>

          <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
            <NuxtLink
              v-if="primaryBanner.button_text && getLink(primaryBanner)"
              :to="getLink(primaryBanner) || localePath('/')"
              class="luxury-button luxury-button--solid"
            >
              {{ primaryBanner.button_text }}
            </NuxtLink>

            <NuxtLink
              :to="localePath('/shop')"
              class="luxury-button luxury-button--ghost border-white/40 text-white hover:border-white hover:text-black"
            >
              {{ t("hero.explore") }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </article>

    <div
      v-if="secondaryBanners.length"
      class="grid w-full border-t border-[color:var(--vt-line)] md:grid-cols-2"
    >
      <article
        v-for="banner in secondaryBanners"
        :key="banner.id"
        class="group relative min-h-[46vh] overflow-hidden bg-[color:var(--vt-soft)]"
      >
        <video
          v-if="isVideoBanner(banner) && getVideoSource(banner)"
          :src="getVideoSource(banner) || undefined"
          class="absolute inset-0 h-full w-full object-cover"
          :poster="getImageSource(banner) || undefined"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
          @error="markVideoFailed(banner)"
        />

        <img
          v-else-if="getImageSource(banner)"
          :src="getImageSource(banner) || undefined"
          :alt="banner.title || 'Banner'"
          class="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />

        <div
          class="absolute inset-0 bg-gradient-to-t from-black/55 via-black/14 to-transparent"
        />

        <div class="relative z-10 flex min-h-[46vh] items-end p-8 lg:p-12">
          <div class="max-w-[480px] text-white">
            <div
              class="mb-4 text-[10px] uppercase tracking-[0.34em] text-white/74"
            >
              {{ t("common.editorialSelection") }}
            </div>

            <h3 class="luxury-serif text-3xl leading-tight lg:text-4xl">
              <NuxtLink
                v-if="banner.title && getLink(banner)"
                :to="getLink(banner) || localePath('/')"
                class="hover:text-white/90"
              >
                {{ banner.title }}
              </NuxtLink>

              <template v-else>
                {{ banner.title }}
              </template>
            </h3>

            <p
              v-if="banner.subtitle"
              class="mt-3 text-sm leading-6 text-white/78 lg:text-base"
            >
              {{ banner.subtitle }}
            </p>

            <NuxtLink
              v-if="banner.button_text && getLink(banner)"
              :to="getLink(banner) || localePath('/')"
              class="mt-6 inline-flex border-b border-white/70 pb-1 text-[11px] uppercase tracking-[0.28em] text-white/92 hover:border-white hover:text-white"
            >
              {{ banner.button_text }}
            </NuxtLink>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
