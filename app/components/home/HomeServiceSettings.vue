<script setup lang="ts">
import type { PublicSetting } from "~/types";

const props = defineProps<{
  settings: PublicSetting[];
}>();

const { t } = useI18n();
const localePath = useLocalePath();
const { email, loading, successMessage, errorMessage, submitNewsletter } =
  useNewsletter();

const settingMap = computed(() => {
  const map = new Map<string, string>();
  props.settings.forEach((item) => {
    if (item.key && item.value) map.set(item.key, item.value);
  });
  return map;
});

const cards = computed(() => [
  {
    title: t("settings.customerService"),
    text:
      settingMap.value.get("customer_service_text") ||
      t("settings.customerServiceText"),
    to: "/contact",
  },
  {
    title: t("settings.boutique"),
    text: settingMap.value.get("boutique_text") || t("settings.boutiqueText"),
    to: "/about",
  },
  {
    title: t("settings.appointments"),
    text:
      settingMap.value.get("appointments_text") ||
      t("settings.appointmentsText"),
    to: "/custom-order",
  },
  {
    title: t("settings.contact"),
    text:
      settingMap.value.get("phone") ||
      settingMap.value.get("email") ||
      t("settings.contactText"),
    to: "/contact",
  },
]);
</script>

<template>
  <section
    class="border-t border-[color:var(--vt-line)] bg-[color:var(--vt-surface-elevated)] text-[color:var(--vt-ivory)]"
  >
    <div
      class="mx-auto grid w-[calc(100%-32px)] max-w-[1540px] py-8 sm:w-[calc(100%-48px)] lg:min-h-[62vh] lg:w-[calc(100%-96px)] lg:grid-cols-[1.05fr_1fr] xl:py-12"
    >
      <div
        class="flex items-center border-b border-[color:var(--vt-line)] px-4 py-9 sm:px-8 lg:border-b-0 lg:border-r lg:px-14 xl:px-20"
      >
        <div class="max-w-[760px]">
          <div class="editorial-kicker">
            {{ t("footer.newsletterEyebrow") }}
          </div>
          <h2
            class="mt-5 break-words luxury-serif text-[2rem] leading-tight sm:text-5xl xl:text-[4.2rem]"
          >
            {{ t("footer.newsletterTitle") }}
          </h2>
          <p
            class="mt-7 max-w-[620px] text-sm leading-7 text-[color:var(--vt-muted)] sm:text-base"
          >
            {{ t("newsletter.text") }}
          </p>

          <form
            class="mt-10 grid max-w-[620px] gap-3 sm:grid-cols-[1fr_auto]"
            @submit.prevent="submitNewsletter('homepage-service')"
          >
            <input
              v-model="email"
              required
              type="email"
              :placeholder="t('newsletter.placeholder')"
              class="luxury-input"
            />
            <button
              type="submit"
              class="luxury-button luxury-button--solid whitespace-nowrap"
              :disabled="loading"
            >
              {{ loading ? t("common.loading") : t("newsletter.button") }}
            </button>
            <p
              v-if="successMessage"
              class="sm:col-span-2 text-sm text-emerald-700"
            >
              {{ successMessage }}
            </p>
            <p v-if="errorMessage" class="sm:col-span-2 text-sm text-red-700">
              {{ errorMessage }}
            </p>
          </form>
        </div>
      </div>

      <div class="grid gap-px bg-[color:var(--vt-line)] sm:grid-cols-2">
        <NuxtLink
          v-for="card in cards"
          :key="card.title"
          :to="localePath(card.to)"
          class="group flex min-h-[240px] flex-col justify-between bg-[color:var(--vt-surface-elevated)] p-8 transition hover:bg-[color:var(--vt-surface)] lg:p-10"
        >
          <div>
            <div
              class="text-[10px] uppercase tracking-[0.34em] text-[color:var(--vt-muted)]"
            >
              VERTONI
            </div>
            <h3 class="mt-6 luxury-serif text-3xl leading-tight">
              {{ card.title }}
            </h3>
            <p class="mt-5 text-sm leading-7 text-[color:var(--vt-muted)]">
              {{ card.text }}
            </p>
          </div>
          <span
            class="mt-8 inline-flex w-fit border-b border-[color:var(--vt-line-strong)] pb-1 text-[10px] uppercase tracking-[0.3em] text-[color:var(--vt-ivory)] group-hover:border-[color:var(--vt-gold)] group-hover:text-[color:var(--vt-gold)]"
          >
            {{ t("common.discover") }}
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
