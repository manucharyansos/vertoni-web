<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    compact?: boolean;
  }>(),
  {
    compact: false,
  },
);

const methods = [
  { name: "ArCa", src: "/payment/arca.svg" },
  { name: "Visa", src: "/payment/visa.svg" },
  { name: "Mastercard", src: "/payment/mastercard.svg" },
  { name: "IDBank", src: "/payment/idbank.svg" },
  { name: "Rocket Line", src: "/payment/rocket-line.svg" },
];
</script>

<template>
  <div class="flex flex-wrap gap-2 sm:gap-2.5">
    <div
      v-for="method in methods"
      :key="method.name"
      class="inline-flex items-center justify-center overflow-hidden rounded-[10px] border bg-white px-2.5 shadow-[0_1px_0_rgba(0,0,0,0.02)]"
      :class="compact ? 'min-h-[34px]' : 'min-h-[38px] sm:min-h-[40px]'"
      :style="{ borderColor: 'rgba(255,255,255,0.12)' }"
    >
      <img
        :src="method.src"
        :alt="method.name"
        class="block w-auto object-contain"
        :class="
          compact ? 'h-[18px] sm:h-5 max-w-[84px]' : 'h-5 sm:h-6 max-w-[98px]'
        "
      />
    </div>
  </div>
</template>
