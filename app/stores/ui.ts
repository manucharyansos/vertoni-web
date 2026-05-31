import { defineStore } from "pinia";
import type {
  DensityMode,
  MotionMode,
  StylePreset,
  ThemeMode,
} from "~/types/ui";

export const useUiStore = defineStore("ui", {
  state: () => ({
    mobileMenuOpen: false,
    theme: "light" as ThemeMode,
    stylePreset: "ivory-light" as StylePreset,
    density: "comfortable" as DensityMode,
    motion: "full" as MotionMode,
    stylePanelOpen: false,
  }),

  actions: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen;
    },

    closeMobileMenu() {
      this.mobileMenuOpen = false;
    },

    setTheme(theme: ThemeMode) {
      this.theme = theme;
    },

    toggleTheme() {
      this.theme = this.theme === "dark" ? "light" : "dark";
      this.stylePreset = this.theme === "dark" ? "luxury-dark" : "ivory-light";
    },

    setStylePreset(stylePreset: StylePreset) {
      this.stylePreset = stylePreset;
      this.theme = stylePreset === "ivory-light" ? "light" : "dark";
    },

    setDensity(density: DensityMode) {
      this.density = density;
    },

    setMotion(motion: MotionMode) {
      this.motion = motion;
    },

    toggleStylePanel() {
      this.stylePanelOpen = !this.stylePanelOpen;
    },

    closeStylePanel() {
      this.stylePanelOpen = false;
    },
  },
});
