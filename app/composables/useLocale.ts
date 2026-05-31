export const useLocaleState = () => {
  const { locale } = useI18n();

  const state = useState<"hy" | "ru" | "en">("locale", () => {
    const current = String(locale.value || "hy");
    return (["hy", "ru", "en"].includes(current) ? current : "hy") as
      | "hy"
      | "ru"
      | "en";
  });

  watch(
    locale,
    (value) => {
      if (["hy", "ru", "en"].includes(String(value))) {
        state.value = value as "hy" | "ru" | "en";
      }
    },
    { immediate: true },
  );

  return state;
};
