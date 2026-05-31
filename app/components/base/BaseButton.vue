<script setup lang="ts">
import type { ButtonSize, ButtonVariant } from "~/types/ui";

interface Props {
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  loading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "md",
  block: false,
  loading: false,
  disabled: false,
  type: "button",
});

const baseClasses =
  "inline-flex items-center justify-center cursor-pointer gap-2 rounded-full font-medium tracking-wide transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

const variantClasses = computed(() => {
  switch (props.variant) {
    case "secondary":
      return "border";
    case "outline":
      return "border bg-transparent";
    case "ghost":
      return "bg-transparent";
    case "luxury":
      return "border bg-transparent shadow-[var(--vt-shadow-luxury)]";
    case "primary":
    default:
      return "border";
  }
});

const sizeClasses = computed(() => {
  switch (props.size) {
    case "sm":
      return "h-9 px-4 text-sm";
    case "lg":
      return "h-12 px-6 text-base";
    case "xl":
      return "h-14 px-7 text-base";
    case "md":
    default:
      return "h-11 px-5 text-sm";
  }
});

const buttonStyle = computed(() => {
  switch (props.variant) {
    case "secondary":
      return {
        backgroundColor: "var(--vt-surface)",
        color: "var(--vt-ivory)",
        borderColor: "var(--vt-line)",
      };
    case "outline":
      return {
        backgroundColor: "transparent",
        color: "var(--vt-ivory)",
        borderColor: "color-mix(in srgb, var(--vt-gold) 55%, transparent 45%)",
      };
    case "ghost":
      return {
        backgroundColor: "transparent",
        color: "var(--vt-ivory)",
        borderColor: "transparent",
      };
    case "luxury":
      return {
        backgroundColor: "transparent",
        color: "var(--vt-gold)",
        borderColor: "var(--vt-gold)",
      };
    case "primary":
    default:
      return {
        backgroundColor: "var(--vt-gold)",
        color: "#111111",
        borderColor: "var(--vt-gold)",
      };
  }
});
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[baseClasses, variantClasses, sizeClasses, block ? 'w-full' : '']"
    :style="buttonStyle"
  >
    <span
      v-if="loading"
      class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
    <slot>{{ label }}</slot>
  </button>
</template>
