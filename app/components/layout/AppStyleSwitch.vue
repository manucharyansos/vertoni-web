<script setup lang="ts">
import {
  Palette,
  SlidersHorizontal,
  SunMoon,
  Sparkles,
  X,
} from "lucide-vue-next";
import { useUiStore } from "~/stores/ui";
import type { DensityMode, MotionMode, StylePreset } from "~/types/ui";

const ui = useUiStore();
const { t } = useI18n();
const { applyStylePreset, applyDensity, applyMotion } = useTheme();

const presets: Array<{ value: StylePreset }> = [
  { value: "luxury-dark" },
  { value: "ivory-light" },
  { value: "editorial-mono" },
  { value: "high-contrast" },
];

const densities: Array<{ value: DensityMode }> = [
  { value: "comfortable" },
  { value: "compact" },
];

const motions: Array<{ value: MotionMode }> = [
  { value: "full" },
  { value: "reduced" },
];
</script>

<template>
  <div class="fixed bottom-4 right-4 z-[70] sm:bottom-6 sm:right-6">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-y-4 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-4 opacity-0"
    >
      <div
        v-if="ui.stylePanelOpen"
        class="mb-3 w-[min(92vw,360px)] overflow-hidden rounded-[28px] border style-panel"
        :style="{ borderColor: 'var(--vt-line)' }"
      >
        <div
          class="flex items-center justify-between border-b px-5 py-4"
          :style="{ borderColor: 'var(--vt-line)' }"
        >
          <div>
            <div
              class="text-xs uppercase tracking-[0.22em]"
              :style="{ color: 'var(--vt-gold)' }"
            >
              {{ t("stylePanel.preferences") }}
            </div>
            <div
              class="mt-1 text-lg font-semibold"
              :style="{ color: 'var(--vt-ivory)' }"
            >
              {{ t("stylePanel.visualControlPanel") }}
            </div>
          </div>
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border"
            :style="{ borderColor: 'var(--vt-line)', color: 'var(--vt-ivory)' }"
            @click="ui.closeStylePanel()"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="space-y-6 px-5 py-5">
          <div>
            <div
              class="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em]"
              :style="{ color: 'var(--vt-muted)' }"
            >
              <Palette class="h-4 w-4" />
              {{ t("stylePanel.stylePresets") }}
            </div>
            <div class="grid gap-3">
              <button
                v-for="preset in presets"
                :key="preset.value"
                type="button"
                class="rounded-[20px] border px-4 py-3 text-left"
                :style="{
                  borderColor:
                    ui.stylePreset === preset.value
                      ? 'var(--vt-gold)'
                      : 'var(--vt-line)',
                  backgroundColor:
                    ui.stylePreset === preset.value
                      ? 'color-mix(in srgb, var(--vt-gold) 10%, transparent 90%)'
                      : 'transparent',
                }"
                @click="applyStylePreset(preset.value)"
              >
                <div
                  class="text-sm font-medium"
                  :style="{ color: 'var(--vt-ivory)' }"
                >
                  {{ t(`stylePanel.presets.${preset.value}.label`) }}
                </div>
                <div
                  class="mt-1 text-xs leading-5"
                  :style="{ color: 'var(--vt-muted)' }"
                >
                  {{ t(`stylePanel.presets.${preset.value}.note`) }}
                </div>
              </button>
            </div>
          </div>

          <div>
            <div
              class="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em]"
              :style="{ color: 'var(--vt-muted)' }"
            >
              <SlidersHorizontal class="h-4 w-4" />
              {{ t("stylePanel.density") }}
            </div>
            <div class="flex gap-2">
              <button
                v-for="density in densities"
                :key="density.value"
                type="button"
                class="flex-1 rounded-full border px-4 py-2 text-sm"
                :style="{
                  borderColor:
                    ui.density === density.value
                      ? 'var(--vt-gold)'
                      : 'var(--vt-line)',
                  color:
                    ui.density === density.value
                      ? 'var(--vt-gold)'
                      : 'var(--vt-ivory)',
                }"
                @click="applyDensity(density.value)"
              >
                {{ t(`stylePanel.densities.${density.value}`) }}
              </button>
            </div>
          </div>

          <div>
            <div
              class="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em]"
              :style="{ color: 'var(--vt-muted)' }"
            >
              <Sparkles class="h-4 w-4" />
              {{ t("stylePanel.motion") }}
            </div>
            <div class="flex gap-2">
              <button
                v-for="motion in motions"
                :key="motion.value"
                type="button"
                class="flex-1 rounded-full border px-4 py-2 text-sm"
                :style="{
                  borderColor:
                    ui.motion === motion.value
                      ? 'var(--vt-gold)'
                      : 'var(--vt-line)',
                  color:
                    ui.motion === motion.value
                      ? 'var(--vt-gold)'
                      : 'var(--vt-ivory)',
                }"
                @click="applyMotion(motion.value)"
              >
                {{ t(`stylePanel.motions.${motion.value}`) }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <button
      type="button"
      class="group inline-flex h-14 w-14 items-center justify-center rounded-full border"
      :style="{
        backgroundColor: 'var(--vt-surface)',
        borderColor: 'var(--vt-line)',
        color: 'var(--vt-ivory)',
        boxShadow: 'var(--vt-shadow-luxury)',
      }"
      @click="ui.toggleStylePanel()"
    >
      <SunMoon class="h-5 w-5 transition duration-200 group-hover:scale-110" />
    </button>
  </div>
</template>
