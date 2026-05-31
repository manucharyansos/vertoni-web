<script setup lang="ts">
import type { InputSize } from "~/types/ui";

interface Props {
  modelValue?: string | number;
  label?: string;
  placeholder?: string;
  type?: string;
  error?: string;
  hint?: string;
  size?: InputSize;
  disabled?: boolean;
  name?: string;
  id?: string;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: "",
  label: "",
  placeholder: "",
  type: "text",
  error: "",
  hint: "",
  size: "md",
  disabled: false,
  name: "",
  id: "",
});

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

const sizeClasses = computed(() => {
  switch (props.size) {
    case "sm":
      return "h-10 px-3 text-sm";
    case "lg":
      return "h-14 px-5 text-base";
    case "md":
    default:
      return "h-12 px-4 text-sm";
  }
});
</script>

<template>
  <div class="w-full">
    <label
      v-if="label"
      :for="id || name"
      class="mb-2 block text-sm font-medium"
      :style="{ color: 'var(--vt-ivory)' }"
    >
      {{ label }}
    </label>

    <input
      :id="id || name"
      :name="name"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="[
        'w-full rounded-2xl border outline-none transition disabled:cursor-not-allowed disabled:opacity-60',
        sizeClasses,
      ]"
      :style="{
        backgroundColor:
          'color-mix(in srgb, var(--vt-surface) 75%, transparent 25%)',
        color: 'var(--vt-ivory)',
        borderColor: error ? '#f87171' : 'var(--vt-line)',
      }"
      @input="
        emit('update:modelValue', ($event.target as HTMLInputElement).value)
      "
    />

    <p v-if="error" class="mt-2 text-sm text-red-400">
      {{ error }}
    </p>

    <p
      v-else-if="hint"
      class="mt-2 text-sm"
      :style="{ color: 'var(--vt-muted)' }"
    >
      {{ hint }}
    </p>
  </div>
</template>
