<script setup lang="ts">
interface Props {
  delay?: number;
  y?: number;
  scaleFrom?: number;
  rotateFrom?: number;
  once?: boolean;
  threshold?: number;
  initialVisible?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  delay: 0,
  y: 48,
  scaleFrom: 0.9,
  rotateFrom: 0,
  once: true,
  threshold: 0.18,
  initialVisible: false,
});

const root = ref<HTMLElement | null>(null);
const visible = ref(props.initialVisible);

let observer: IntersectionObserver | null = null;

onMounted(() => {
  if (!import.meta.client || !root.value) return;

  if (props.initialVisible) return;

  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;

      if (entry.isIntersecting) {
        visible.value = true;

        if (props.once && observer) {
          observer.disconnect();
          observer = null;
        }
      } else if (!props.once) {
        visible.value = false;
      }
    },
    {
      threshold: props.threshold,
      rootMargin: "0px 0px -10% 0px",
    },
  );

  observer.observe(root.value);
});

onBeforeUnmount(() => {
  if (observer) observer.disconnect();
});
</script>

<template>
  <div
    ref="root"
    :style="{
      opacity: visible ? '1' : '0',
      transform: visible
        ? 'translate3d(0,0,0) scale(1) rotate(0deg)'
        : `translate3d(0, ${y}px, 0) scale(${scaleFrom}) rotate(${rotateFrom}deg)`,
      filter: visible ? 'blur(0px)' : 'blur(10px)',
      transition:
        'opacity 900ms cubic-bezier(.16,1,.3,1), transform 1200ms cubic-bezier(.16,1,.3,1), filter 1000ms cubic-bezier(.16,1,.3,1)',
      transitionDelay: `${delay}ms`,
      willChange: 'transform, opacity, filter',
    }"
  >
    <slot />
  </div>
</template>
