<script setup lang="ts">
const { initTheme } = useTheme();

onMounted(() => {
  initTheme();
});
</script>

<template>
  <div
    class="min-h-screen"
    :style="{ backgroundColor: 'var(--vt-bg)', color: 'var(--vt-ivory)' }"
  >
    <AppHeader />

    <main class="min-h-[calc(100vh-180px)]">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>
