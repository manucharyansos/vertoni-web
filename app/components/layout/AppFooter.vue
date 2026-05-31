<script setup lang="ts">
import type { Category, PublicSetting } from "~/types";
import { buildCategoryTree, normalizeList } from "~/composables/useCatalog";

const { t } = useI18n();
const localePath = useLocalePath();
const locale = useLocaleState();
const api = useApi();
const { email, loading, successMessage, errorMessage, submitNewsletter } =
  useNewsletter();

const instagramUrl = "https://www.instagram.com/vertoni.leather/";
const facebookUrl = "https://www.facebook.com/Vertoni.Official";
const contactEmail = "info@verthoni.com";
const currentYear = new Date().getFullYear();

const { data: categoriesResponse } = await useAsyncData(
  () => `footer-categories-${locale.value}`,
  () => api("/categories", { query: { locale: locale.value, tree: 1 } }),
  { watch: [locale], server: false, lazy: true },
);

const categories = computed(() =>
  buildCategoryTree(normalizeList<Category>(categoriesResponse.value)).slice(
    0,
    7,
  ),
);

const { data: settingsResponse } = await useAsyncData(
  () => `footer-settings-${locale.value}`,
  () => api("/homepage", { query: { locale: locale.value } }),
  { watch: [locale], server: false, lazy: true },
);

const settings = computed(() => {
  const response: any = settingsResponse.value || {};
  const list = Array.isArray(response.settings) ? response.settings : [];
  return list as PublicSetting[];
});

const settingValue = (key: string, fallback: string) =>
  settings.value.find((item) => item.key === key)?.value || fallback;

const customerServiceLinks = computed(() => [
  { label: t("footer.contactUs"), to: "/contact" },
  { label: t("footer.faq"), to: "/info/faq" },
  { label: t("footer.productCare"), to: "/info/product-care" },
  { label: t("footer.returns"), to: "/info/returns" },
  { label: t("footer.bespokeRequests"), to: "/info/custom-orders" },
]);

const legalLinks = computed(() => [
  { label: t("footer.legalInfo"), to: "/info/legal-info" },
  { label: t("footer.termsOfUse"), to: "/info/terms-of-use" },
  { label: t("footer.privacyPolicy"), to: "/info/privacy-policy" },
  { label: t("footer.cookies"), to: "/info/cookies" },
  { label: t("footer.cookieSettings"), to: "/info/cookie-settings" },
  {
    label: t("footer.intellectualProperty"),
    to: "/info/intellectual-property",
  },
  { label: t("footer.reportViolation"), to: "/info/report-violation" },
  { label: t("footer.accessibility"), to: "/info/accessibility" },
]);
</script>

<template>
  <footer
    class="border-t text-[color:var(--vt-ivory)]"
    :style="{
      borderColor: 'var(--vt-line)',
      backgroundColor: 'var(--vt-surface-elevated)',
    }"
  >
    <div
      class="border-b py-10 sm:py-14 lg:py-16"
      :style="{
        borderColor: 'var(--vt-line)',
        backgroundColor: 'var(--vt-soft)',
      }"
    >
      <div class="container-shell">
        <div class="mx-auto max-w-5xl text-center">
          <div
            class="text-[10px] uppercase tracking-[0.34em]"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("footer.newsletterEyebrow") }}
          </div>
          <h2
            class="mt-4 break-words text-[28px] font-medium leading-tight tracking-[0.01em] sm:text-4xl lg:text-5xl"
            :style="{ color: 'var(--vt-ivory)' }"
          >
            {{ t("newsletter.title") }}
          </h2>
          <p
            class="mx-auto mt-4 max-w-3xl text-sm leading-7 sm:text-base"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("newsletter.text") }}
          </p>

          <form
            class="mx-auto mt-8 grid max-w-4xl gap-0 overflow-hidden rounded-[10px] border sm:grid-cols-[1fr_auto]"
            :style="{ borderColor: 'var(--vt-line)' }"
            @submit.prevent="submitNewsletter('footer')"
          >
            <input
              v-model="email"
              required
              type="email"
              :placeholder="t('newsletter.placeholder')"
              class="min-h-[66px] w-full border-0 bg-[color:var(--vt-surface-elevated)] px-6 text-base outline-none"
              :style="{ color: 'var(--vt-ivory)' }"
            />
            <button
              type="submit"
              class="inline-flex min-h-[66px] items-center justify-center border-l px-7 text-[13px] font-medium"
              :style="{
                borderColor: 'var(--vt-line)',
                backgroundColor: 'var(--vt-surface-elevated)',
                color: 'var(--vt-ivory)',
              }"
              :disabled="loading"
            >
              {{ loading ? t("common.loading") : t("newsletter.button") }}
              <span class="ml-3 text-lg">›</span>
            </button>
          </form>

          <p v-if="successMessage" class="mt-4 text-sm text-emerald-700">
            {{ successMessage }}
          </p>
          <p v-if="errorMessage" class="mt-4 text-sm text-red-700">
            {{ errorMessage }}
          </p>
        </div>
      </div>
    </div>

    <div class="container-shell py-14 lg:py-18">
      <div
        class="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.1fr_0.75fr_0.85fr_1fr_0.9fr]"
      >
        <div>
          <div
            class="text-[10px] uppercase tracking-[0.36em]"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("footer.maison") }}
          </div>
          <NuxtLink
            :to="localePath('/')"
            class="mt-3 block luxury-serif text-4xl uppercase tracking-[0.28em]"
            >{{ t("brand") }}</NuxtLink
          >
          <p
            class="mt-5 max-w-md text-sm leading-7"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("footer.description") }}
          </p>
          <div class="mt-7 flex items-center gap-3">
            <a
              :href="instagramUrl"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="t('footer.instagram')"
              class="inline-flex h-11 w-11 items-center justify-center border border-[color:var(--vt-line-strong)] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)]"
            >
              <svg
                viewBox="0 0 24 24"
                class="h-5 w-5"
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
            </a>
            <a
              :href="facebookUrl"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="t('footer.facebook')"
              class="inline-flex h-11 w-11 items-center justify-center border border-[color:var(--vt-line-strong)] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)]"
            >
              <svg
                viewBox="0 0 24 24"
                class="h-5 w-5"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M14.2 8.25V6.9c0-.64.43-.79.73-.79h1.86V3.15L14.2 3.14c-2.88 0-3.54 2.16-3.54 3.54v1.57H8.4v3.05h2.26V21h3.08v-9.7h2.58l.34-3.05h-2.46Z"
                />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <div
            class="text-[10px] uppercase tracking-[0.3em]"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("footer.collectionsTitle") }}
          </div>
          <div class="mt-5 space-y-3.5">
            <NuxtLink
              v-for="category in categories"
              :key="category.id"
              :to="localePath(`/shop/${category.slug}`)"
              class="block text-sm uppercase tracking-[0.14em] hover:text-[color:var(--vt-gold-soft)]"
            >
              {{ category.menu_title || category.name }}
            </NuxtLink>
          </div>
        </div>

        <div>
          <div
            class="text-[10px] uppercase tracking-[0.3em]"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("footer.customerCare") }}
          </div>
          <div
            class="mt-5 space-y-3.5 text-sm"
            :style="{ color: 'var(--vt-ivory-soft)' }"
          >
            <NuxtLink
              v-for="link in customerServiceLinks"
              :key="link.to"
              :to="localePath(link.to)"
              class="block hover:text-[color:var(--vt-gold-soft)]"
            >
              {{ link.label }}
            </NuxtLink>
          </div>
        </div>

        <div>
          <div
            class="text-[10px] uppercase tracking-[0.3em]"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("footer.legalInfo") }}
          </div>
          <div
            class="mt-5 space-y-3.5 text-sm"
            :style="{ color: 'var(--vt-ivory-soft)' }"
          >
            <NuxtLink
              v-for="link in legalLinks"
              :key="link.to"
              :to="localePath(link.to)"
              class="block hover:text-[color:var(--vt-gold-soft)]"
            >
              {{ link.label }}
            </NuxtLink>
          </div>
        </div>

        <div>
          <div
            class="text-[10px] uppercase tracking-[0.3em]"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("footer.houseInfo") }}
          </div>
          <div
            class="mt-5 space-y-4 text-sm leading-7"
            :style="{ color: 'var(--vt-ivory-soft)' }"
          >
            <div>{{ settingValue("address", "Yerevan, Armenia") }}</div>
            <a
              :href="`mailto:${settingValue('email', contactEmail)}`"
              class="block hover:text-[color:var(--vt-gold-soft)]"
              >{{ settingValue("email", contactEmail) }}</a
            >
            <p>
              {{ t("footer.appointmentsPrefix") }}
              <a
                :href="`mailto:${settingValue('email', contactEmail)}`"
                class="border-b border-[color:var(--vt-line-strong)] pb-0.5 hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold-soft)]"
                >{{ settingValue("email", contactEmail) }}</a
              >{{ t("footer.appointmentsSuffix") }}
            </p>
          </div>
        </div>
      </div>

      <div
        class="mt-12 flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
        :style="{ borderColor: 'var(--vt-line)', color: 'var(--vt-muted)' }"
      >
        <div>
          © {{ currentYear }} {{ t("brand") }}. {{ t("footer.copyright") }}
        </div>
        <div>verthoni.com</div>
      </div>
    </div>
  </footer>
</template>
