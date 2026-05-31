import { useNotificationsStore } from "~/stores/notifications";

export const useNewsletter = () => {
  const api = useApi();
  const { t, locale } = useI18n();
  const notifications = useNotificationsStore();

  const email = ref("");
  const loading = ref(false);
  const successMessage = ref("");
  const errorMessage = ref("");

  const submitNewsletter = async (source = "website") => {
    successMessage.value = "";
    errorMessage.value = "";

    const normalizedEmail = email.value.trim().toLowerCase();

    if (!normalizedEmail) {
      errorMessage.value = t("newsletter.required");
      notifications.warning(t("notifications.requiredFieldsTitle"), errorMessage.value);
      return;
    }

    loading.value = true;

    try {
      await api("/newsletter-subscriptions", {
        method: "POST",
        body: {
          email: normalizedEmail,
          locale: locale.value,
          source,
        },
      });

      successMessage.value = t("newsletter.success");
      notifications.success(t("newsletter.successTitle"), successMessage.value);
      email.value = "";
    } catch (error: any) {
      errorMessage.value = error?.data?.message || t("newsletter.error");
      notifications.error(t("notifications.genericErrorTitle"), errorMessage.value);
    } finally {
      loading.value = false;
    }
  };

  return {
    email,
    loading,
    successMessage,
    errorMessage,
    submitNewsletter,
  };
};
