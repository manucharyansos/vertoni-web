<script setup lang="ts">
import AppHeader from "~/components/layout/AppHeader.vue";
import AppFooter from "~/components/layout/AppFooter.vue";
import AppStyleSwitch from "~/components/layout/AppStyleSwitch.vue";
import AppNotifications from "~/components/ui/AppNotifications.vue";
import PageSkeleton from "~/components/ui/PageSkeleton.vue";

const { initTheme } = useTheme();
const route = useRoute();
const config = useRuntimeConfig();
const { locale } = useI18n();
const nuxtApp = useNuxtApp();
const pageChanging = ref(false);

nuxtApp.hook("page:start", () => {
  pageChanging.value = true;
});

nuxtApp.hook("page:finish", () => {
  setTimeout(() => {
    pageChanging.value = false;
  }, 120);
});

const siteUrl = computed(() =>
  String(config.public.siteUrl || "https://verthoni.com").replace(/\/$/, ""),
);

const canonicalUrl = computed(() => {
  const path = route.path === "/hy" ? "/" : route.path;
  return `${siteUrl.value}${path}`;
});

const siteTitle = "VERTONI | Կաշվե ձեռագործ արտադրանք";
const siteDescription =
  "VERTONI-ն ներկայացնում է կաշվե պայուսակներ, դրամապանակներ, աքսեսուարներ, կոշիկներ և անհատական պատվերներ՝ ընտրված նյութերով ու ձեռքի մաքուր աշխատանքով։";

useHead({
  htmlAttrs: computed(() => ({ lang: locale.value || "hy" })),
  link: computed(() => [
    { rel: "canonical", href: canonicalUrl.value },
    { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
    { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  ]),
});

useSeoMeta({
  title: siteTitle,
  description: siteDescription,
  ogSiteName: "VERTONI",
  ogTitle: siteTitle,
  ogDescription: siteDescription,
  ogType: "website",
  ogUrl: canonicalUrl,
  ogImage: computed(() => `${siteUrl.value}/og-image.jpg`),
  ogImageWidth: "1200",
  ogImageHeight: "630",
  ogImageAlt: "VERTONI leather atelier",
  twitterCard: "summary_large_image",
  twitterTitle: siteTitle,
  twitterDescription: siteDescription,
  twitterImage: computed(() => `${siteUrl.value}/og-image.jpg`),
});

onMounted(() => {
  initTheme();
});
</script>

<template>
  <div
    class="flex min-h-screen flex-col"
    :style="{ backgroundColor: 'var(--vt-bg)', color: 'var(--vt-ivory)' }"
  >
    <AppHeader />

    <main>
      <PageSkeleton v-if="pageChanging" type="page" />
      <NuxtPage v-else />
    </main>

    <AppFooter />

    <AppStyleSwitch />
    <AppNotifications />
  </div>
</template>
