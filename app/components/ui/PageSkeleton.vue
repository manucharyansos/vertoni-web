<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    type?: 'home' | 'product' | 'catalog' | 'page'
  }>(),
  {
    type: 'page',
  },
)

const blocks = computed(() => {
  if (props.type === 'product') return 6
  if (props.type === 'catalog') return 8
  if (props.type === 'home') return 7
  return 5
})
</script>

<template>
  <div
    class="page-skeleton min-h-[70vh] animate-pulse"
    :class="props.type === 'catalog' ? 'px-0' : 'container-shell'"
    aria-hidden="true"
  >
    <div v-if="props.type === 'home'" class="space-y-8 pb-14 pt-6 lg:pt-10">
      <div class="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <div class="h-[420px] border bg-[color:var(--vt-surface-elevated)] lg:h-[620px]" />
        <div class="grid gap-5">
          <div class="h-[300px] border bg-[color:var(--vt-surface-elevated)]" />
          <div class="h-[300px] border bg-[color:var(--vt-surface-elevated)]" />
        </div>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in blocks"
          :key="item"
          class="h-56 border bg-[color:var(--vt-surface-elevated)]"
        />
      </div>
    </div>

    <div v-else-if="props.type === 'product'" class="grid gap-8 pb-16 pt-[54px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-[128px]">
      <div class="space-y-4">
        <div class="h-[72svh] min-h-[360px] border bg-[color:var(--vt-surface-elevated)] sm:min-h-[480px] lg:h-[64vh] lg:min-h-[440px] xl:h-[620px]" />
        <div class="grid grid-cols-4 gap-3 sm:grid-cols-5">
          <div v-for="item in 5" :key="item" class="h-24 border bg-[color:var(--vt-surface-elevated)]" />
        </div>
      </div>
      <div class="border bg-[color:var(--vt-surface-elevated)] p-5 md:p-8">
        <div class="h-3 w-32 bg-[color:var(--vt-line-strong)]" />
        <div class="mt-5 h-12 w-3/4 bg-[color:var(--vt-line-strong)]" />
        <div class="mt-5 h-4 w-full bg-[color:var(--vt-line)]" />
        <div class="mt-3 h-4 w-4/5 bg-[color:var(--vt-line)]" />
        <div class="mt-7 h-9 w-40 bg-[color:var(--vt-line-strong)]" />
        <div class="mt-7 grid gap-3 sm:grid-cols-2">
          <div v-for="item in 6" :key="item" class="h-20 border bg-[color:var(--vt-surface)]" />
        </div>
      </div>
    </div>

    <div v-else-if="props.type === 'catalog'" class="pb-14">
      <div class="h-[34vh] min-h-[220px] w-full bg-[color:var(--vt-surface-elevated)] md:h-[50vh] md:min-h-[380px] xl:h-[56vh]" />
      <div class="border-b px-4 py-4 md:px-8 xl:px-12" :style="{ borderColor: 'var(--vt-line)' }">
        <div class="mx-auto h-4 w-56 bg-[color:var(--vt-line-strong)]" />
      </div>
      <div class="grid w-full grid-cols-2 gap-2 px-2 pt-4 md:grid-cols-3 md:gap-4 md:px-4 xl:grid-cols-4 xl:px-5">
        <div v-for="item in blocks" :key="item" class="h-[360px] border bg-[color:var(--vt-surface-elevated)]" />
      </div>
    </div>

    <div v-else class="space-y-6 py-14">
      <div class="h-12 w-2/3 bg-[color:var(--vt-line-strong)]" />
      <div class="h-4 w-full bg-[color:var(--vt-line)]" />
      <div class="h-4 w-5/6 bg-[color:var(--vt-line)]" />
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="item in blocks" :key="item" class="h-60 border bg-[color:var(--vt-surface-elevated)]" />
      </div>
    </div>
  </div>
</template>
