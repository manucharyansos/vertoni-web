<script setup lang="ts">
interface Props {
  padded?: boolean;
  hoverable?: boolean;
}

withDefaults(defineProps<Props>(), {
  padded: true,
  hoverable: false,
});
</script>

<template>
  <div
    :class="[
      'luxury-panel rounded-[1.5rem]',
      padded ? 'p-5 sm:p-6' : '',
      hoverable ? 'transition duration-300 hover:-translate-y-1' : '',
    ]"
  >
    <slot />
  </div>
</template>
