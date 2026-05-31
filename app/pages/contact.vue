<script setup lang="ts">
import { useNotificationsStore } from "~/stores/notifications";
const { t } = useI18n();
const api = useApi();
const localePath = useLocalePath();
const notifications = useNotificationsStore();

const instagramUrl = "https://www.instagram.com/vertoni.leather/";
const facebookUrl = "https://www.facebook.com/Vertoni.Official";
const contactEmail = "info@verthoni.com";

const form = reactive({
  name: "",
  phone: "",
  email: "",
  message: "",
});

const submitLoading = ref(false);
const submitted = ref(false);
const errorMessage = ref("");

const contactCards = computed(() => [
  {
    label: "Instagram",
    icon: "instagram",
    text: t("contactPage.instagramText"),
    href: instagramUrl,
    cta: t("contactPage.openInstagram"),
  },
  {
    label: "Facebook",
    icon: "facebook",
    text: t("contactPage.facebookText"),
    href: facebookUrl,
    cta: t("contactPage.openFacebook"),
  },
  {
    label: t("footer.emailLabel"),
    icon: "email",
    text: t("contactPage.emailText"),
    href: `mailto:${contactEmail}`,
    cta: t("contactPage.writeEmail"),
  },
]);

const onSubmit = async () => {
  submitted.value = false;
  errorMessage.value = "";
  submitLoading.value = true;

  try {
    await api("/contact-messages", {
      method: "POST",
      body: {
        name: form.name,
        phone: form.phone,
        email: form.email,
        message: form.message,
      },
    });

    submitted.value = true;
    notifications.success(t("contactPage.successTitle"), t("contactPage.success"));
    form.name = "";
    form.phone = "";
    form.email = "";
    form.message = "";
  } catch (error: any) {
    errorMessage.value = error?.data?.message || t("contactPage.error");
    notifications.error(t("notifications.genericErrorTitle"), errorMessage.value);
  } finally {
    submitLoading.value = false;
  }
};
</script>

<template>
  <main class="bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]">
    <section
      class="mx-auto grid min-h-screen w-full border-b border-[color:var(--vt-line)] bg-[color:var(--vt-bg)] lg:w-[calc(100%-96px)] lg:max-w-[1540px] lg:grid-cols-[0.96fr_1.04fr] 2xl:max-w-[1560px]"
    >
      <aside
        class="relative min-h-[62vh] overflow-hidden bg-[color:var(--vt-soft)] lg:min-h-screen"
      >
        <img
          src="/images/home/hero-side.jpg"
          :alt="t('contactPage.title')"
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div
          class="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,8,7,0.08)_0%,rgba(9,8,7,0.18)_48%,rgba(9,8,7,0.62)_100%)]"
        />

        <div
          class="relative z-10 flex min-h-[62vh] flex-col justify-end px-6 pb-10 pt-[calc(var(--vt-header-height)+2rem)] text-white sm:px-10 lg:min-h-screen lg:px-14 lg:pb-14 xl:px-20"
        >
          <div class="max-w-[820px]">
            <div
              class="mb-6 text-[11px] uppercase tracking-[0.42em] text-white/76"
            >
              {{ t("contactPage.eyebrow") }}
            </div>
            <h1
              class="luxury-serif text-5xl leading-[0.94] sm:text-6xl xl:text-[6.2rem]"
            >
              {{ t("contactPage.title") }}
            </h1>
            <p
              class="mt-7 max-w-[650px] text-sm leading-7 text-white/84 sm:text-base"
            >
              {{ t("contactPage.text") }}
            </p>
          </div>
        </div>
      </aside>

      <section
        class="flex min-h-screen items-center bg-[color:var(--vt-surface)] px-5 py-12 sm:px-8 lg:px-12 lg:py-[calc(var(--vt-header-height)+2rem)] xl:px-16"
      >
        <div class="mx-auto w-full max-w-[820px]">
          <div class="mb-8 border-b border-[color:var(--vt-line)] pb-7">
            <div class="editorial-kicker">
              {{ t("contactPage.detailsEyebrow") }}
            </div>
            <h2
              class="mt-3 luxury-serif text-3xl leading-tight sm:text-4xl xl:text-5xl"
            >
              {{ t("contactPage.detailsTitle") }}
            </h2>
            <p
              class="mt-5 max-w-2xl text-sm leading-7 text-[color:var(--vt-muted)]"
            >
              {{ t("contactPage.detailsText") }}
            </p>
          </div>

          <div
            class="mb-8 grid gap-px bg-[color:var(--vt-line)] md:grid-cols-3"
          >
            <a
              v-for="card in contactCards"
              :key="card.label"
              :href="card.href"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex min-h-[220px] flex-col justify-between bg-[color:var(--vt-surface)] p-6 transition hover:bg-[color:var(--vt-surface-elevated)]"
            >
              <div>
                <div
                  class="text-[10px] uppercase tracking-[0.3em] text-[color:var(--vt-gold)]"
                >
                  {{ card.label }}
                </div>
                <div
                  class="mt-5 inline-flex h-12 w-12 items-center justify-center border border-[color:var(--vt-line-strong)] text-[color:var(--vt-ivory)] group-hover:border-[color:var(--vt-gold)] group-hover:text-[color:var(--vt-gold)]"
                >
                  <svg
                    v-if="card.icon === 'instagram'"
                    viewBox="0 0 24 24"
                    class="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="0.7"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                  <svg
                    v-else-if="card.icon === 'facebook'"
                    viewBox="0 0 24 24"
                    class="h-6 w-6"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M14.2 8.25V6.9c0-.64.43-.79.73-.79h1.86V3.15L14.2 3.14c-2.88 0-3.54 2.16-3.54 3.54v1.57H8.4v3.05h2.26V21h3.08v-9.7h2.58l.34-3.05h-2.46Z"
                    />
                  </svg>
                  <svg
                    v-else
                    viewBox="0 0 24 24"
                    class="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </div>
                <p class="mt-5 text-sm leading-6 text-[color:var(--vt-muted)]">
                  {{ card.text }}
                </p>
              </div>
              <span
                class="mt-8 inline-flex w-fit border-b border-[color:var(--vt-line-strong)] pb-1 text-[10px] uppercase tracking-[0.26em] text-[color:var(--vt-ivory)] group-hover:border-[color:var(--vt-gold)] group-hover:text-[color:var(--vt-gold)]"
              >
                {{ card.cta }}
              </span>
            </a>
          </div>

          <div
            class="mb-8 grid gap-px bg-[color:var(--vt-line)] md:grid-cols-[0.95fr_1.05fr]"
          >
            <div class="bg-[color:var(--vt-surface)] p-7">
              <div
                class="text-[10px] uppercase tracking-[0.3em] text-[color:var(--vt-gold)]"
              >
                {{ t("contactPage.customTitle") }}
              </div>
              <p class="mt-4 text-sm leading-7 text-[color:var(--vt-muted)]">
                {{ t("contactPage.customText") }}
              </p>
            </div>
            <div
              class="flex flex-col justify-center gap-5 bg-[color:var(--vt-surface)] p-7"
            >
              <NuxtLink
                :to="localePath('/custom-order')"
                class="inline-flex w-fit border-b border-[color:var(--vt-line-strong)] pb-1 text-[11px] uppercase tracking-[0.3em] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)]"
                >{{ t("contactPage.customButton") }}</NuxtLink
              >
              <a
                :href="`mailto:${contactEmail}`"
                class="inline-flex w-fit border-b border-[color:var(--vt-line-strong)] pb-1 text-sm text-[color:var(--vt-muted)] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)]"
                >{{ t("contactPage.customEmailPrefix") }} {{ contactEmail }}</a
              >
            </div>
          </div>

          <form
            class="grid gap-4 border-t border-[color:var(--vt-line)] pt-8"
            @submit.prevent="onSubmit"
          >
            <div>
              <div class="editorial-kicker">
                {{ t("contactPage.formEyebrow") }}
              </div>
              <h2 class="mt-3 luxury-serif text-3xl leading-tight sm:text-4xl">
                {{ t("contactPage.formTitle") }}
              </h2>
            </div>

            <div class="grid gap-4 md:grid-cols-2">
              <label class="grid gap-2 text-sm">
                <span
                  class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                  >{{ t("contactPage.name") }}</span
                >
                <input
                  v-model="form.name"
                  required
                  class="luxury-input"
                  type="text"
                />
              </label>
              <label class="grid gap-2 text-sm">
                <span
                  class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                  >{{ t("contactPage.phone") }}</span
                >
                <input v-model="form.phone" class="luxury-input" type="tel" />
              </label>
            </div>

            <label class="grid gap-2 text-sm">
              <span
                class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                >{{ t("contactPage.email") }}</span
              >
              <input v-model="form.email" class="luxury-input" type="email" />
            </label>

            <label class="grid gap-2 text-sm">
              <span
                class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                >{{ t("contactPage.message") }}</span
              >
              <textarea
                v-model="form.message"
                required
                rows="5"
                class="luxury-input min-h-[150px] py-4"
                :placeholder="t('contactPage.messagePlaceholder')"
              />
            </label>

            <div
              v-if="submitted"
              class="border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700"
            >
              {{ t("contactPage.success") }}
            </div>

            <div
              v-if="errorMessage"
              class="border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700"
            >
              {{ errorMessage }}
            </div>

            <button
              type="submit"
              class="mt-3 inline-flex w-fit border-b border-[color:var(--vt-line-strong)] pb-1 text-left text-[11px] uppercase tracking-[0.32em] text-[color:var(--vt-ivory)] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)] disabled:opacity-60"
              :disabled="submitLoading"
            >
              {{
                submitLoading ? t("common.loading") : t("contactPage.submit")
              }}
            </button>
          </form>
        </div>
      </section>
    </section>
  </main>
</template>
