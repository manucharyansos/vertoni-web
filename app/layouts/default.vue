<script setup lang="ts">
import AppHeader from "~/components/layout/AppHeader.vue";
import AppFooter from "~/components/layout/AppFooter.vue";
import AppStyleSwitch from "~/components/layout/AppStyleSwitch.vue";
import AppNotifications from "~/components/ui/AppNotifications.vue";

const { initTheme } = useTheme();
const route = useRoute();

const isHomePage = computed(() => {
  const path = route.path.replace(/\/$/, "") || "/";
  return path === "/" || path === "/hy" || path === "/ru" || path === "/en";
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

    <main class="flex-1" :class="isHomePage ? '' : 'pt-[var(--vt-header-height)]'">
      <slot />
    </main>

    <AppFooter />

    <AppStyleSwitch />
    <AppNotifications />
  </div>
</template>
