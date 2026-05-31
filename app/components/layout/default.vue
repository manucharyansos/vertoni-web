<script setup lang="ts">
const { initTheme } = useTheme();
const route = useRoute();

const isHomePage = computed(
  () =>
    route.path === "/" ||
    route.path === "/hy" ||
    route.path === "/ru" ||
    route.path === "/en",
);

onMounted(() => {
  initTheme();
});
</script>

<template>
  <div
    class="min-h-screen"
    :style="{ backgroundColor: 'var(--vt-bg)', color: 'var(--vt-ivory)' }"
  >
    <LayoutAppHeader />

    <main
      :class="
        isHomePage
          ? 'min-h-screen'
          : 'min-h-[calc(100vh-180px)] pt-[var(--vt-header-height)]'
      "
    >
      <slot />
    </main>

    <LayoutAppFooter />
  </div>
</template>
