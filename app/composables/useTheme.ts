import type {
  DensityMode,
  MotionMode,
  StylePreset,
  ThemeMode,
} from "~/types/ui";
import { useUiStore } from "~/stores/ui";

const applyDomPreferences = (
  theme: ThemeMode,
  stylePreset: StylePreset,
  density: DensityMode,
  motion: MotionMode,
) => {
  if (!import.meta.client) return;

  const root = document.documentElement;

  if (theme === "dark") root.classList.add("dark");
  else root.classList.remove("dark");

  root.dataset.theme = theme;
  root.dataset.stylePreset = stylePreset;
  root.dataset.density = density;
  root.dataset.motion = motion;
};

export const useTheme = () => {
  const ui = useUiStore();

  const syncPreferences = () => {
    applyDomPreferences(ui.theme, ui.stylePreset, ui.density, ui.motion);

    if (!import.meta.client) return;
    localStorage.setItem("vertoni-theme", ui.theme);
    localStorage.setItem("vertoni-style-preset", ui.stylePreset);
    localStorage.setItem("vertoni-density", ui.density);
    localStorage.setItem("vertoni-motion", ui.motion);
  };

  const applyTheme = (theme: ThemeMode) => {
    ui.setTheme(theme);
    ui.setStylePreset(theme === "dark" ? "luxury-dark" : "ivory-light");
    syncPreferences();
  };

  const applyStylePreset = (stylePreset: StylePreset) => {
    ui.setStylePreset(stylePreset);
    syncPreferences();
  };

  const applyDensity = (density: DensityMode) => {
    ui.setDensity(density);
    syncPreferences();
  };

  const applyMotion = (motion: MotionMode) => {
    ui.setMotion(motion);
    syncPreferences();
  };

  const initTheme = () => {
    if (!import.meta.client) return;

    const savedTheme =
      (localStorage.getItem("vertoni-theme") as ThemeMode | null) || "light";
    const savedPreset =
      (localStorage.getItem("vertoni-style-preset") as StylePreset | null) ||
      (savedTheme === "dark" ? "luxury-dark" : "ivory-light");
    const savedDensity =
      (localStorage.getItem("vertoni-density") as DensityMode | null) ||
      "comfortable";
    const savedMotion =
      (localStorage.getItem("vertoni-motion") as MotionMode | null) || "full";

    ui.setTheme(savedTheme === "dark" ? "dark" : "light");
    ui.setStylePreset(savedPreset);
    ui.setDensity(savedDensity);
    ui.setMotion(savedMotion);
    syncPreferences();
  };

  return {
    applyTheme,
    applyStylePreset,
    applyDensity,
    applyMotion,
    initTheme,
    syncPreferences,
  };
};
