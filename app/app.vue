<script setup lang="ts">
import AppHeader from '~/components/layout/AppHeader.vue'
import AppFooter from '~/components/layout/AppFooter.vue'
import AppStyleSwitch from '~/components/layout/AppStyleSwitch.vue'

const { initTheme } = useTheme()
const route = useRoute()

const isHomePage = computed(() => {
  const normalizedPath = route.path.replace(/\/$/, '') || '/'
  return normalizedPath === '/' || normalizedPath === '/ru' || normalizedPath === '/en'
})

onMounted(() => {
  initTheme()
})
</script>

<template>
  <div class="flex min-h-screen flex-col" :style="{ backgroundColor: 'var(--vt-bg)', color: 'var(--vt-ivory)' }">
    <AppHeader />

    <main class="flex-1" :class="isHomePage ? '' : 'pt-[76px] lg:pt-[122px]'">
      <NuxtPage />
    </main>

    <AppFooter />

    <AppStyleSwitch />
  </div>
</template>
