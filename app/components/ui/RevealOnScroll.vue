<script setup lang="ts">
const props = withDefaults(
    defineProps<{
      delay?: number
      y?: number
      scale?: number
      once?: boolean
      threshold?: number
      tag?: string
    }>(),
    {
      delay: 0,
      y: 22,
      scale: 0.94,
      once: true,
      threshold: 0.18,
      tag: 'div',
    },
)

const isVisible = ref(false)
const root = ref<HTMLElement | null>(null)

let observer: IntersectionObserver | null = null

onMounted(() => {
  if (!import.meta.client || !root.value) return

  observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isVisible.value = true

            if (props.once && observer) {
              observer.disconnect()
              observer = null
            }
          } else if (!props.once) {
            isVisible.value = false
          }
        })
      },
      {
        threshold: props.threshold,
      },
  )

  observer.observe(root.value)
})

onBeforeUnmount(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>

<template>
  <component
      :is="tag"
      ref="root"
      class="reveal-on-scroll"
      :class="{ 'is-visible': isVisible }"
      :style="{
      '--reveal-delay': `${delay}ms`,
      '--reveal-y': `${y}px`,
      '--reveal-scale': scale,
    }"
  >
    <slot />
  </component>
</template>

<style scoped>
.reveal-on-scroll {
  opacity: 0;
  transform: translateY(var(--reveal-y)) scale(var(--reveal-scale));
  transition:
      opacity 0.75s ease,
      transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--reveal-delay);
  will-change: transform, opacity;
}

.reveal-on-scroll.is-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
</style>