<script setup lang="ts">
const { t, te } = useI18n();
const route = useRoute();
const localePath = useLocalePath();

const validSlugs = [
  "faq",
  "product-care",
  "returns",
  "custom-orders",
  "legal-info",
  "terms-of-use",
  "privacy-policy",
  "cookies",
  "cookie-settings",
  "intellectual-property",
  "report-violation",
  "accessibility",
];

const mailActionSlugs = [
  "faq",
  "product-care",
  "returns",
  "legal-info",
  "privacy-policy",
  "intellectual-property",
  "report-violation",
  "accessibility",
];

const pageSlug = computed(() => {
  const slug = String(route.params.slug || "");
  return validSlugs.includes(slug) ? slug : "legal-info";
});

const pageKey = computed(() => `infoPages.pages.${pageSlug.value}`);

const blocks = computed(() => {
  return Array.from({ length: 8 }, (_, index) => {
    const n = index + 1;
    const headingKey = `${pageKey.value}.h${n}`;
    const textKey = `${pageKey.value}.p${n}`;

    return {
      n,
      headingKey,
      textKey,
      hasHeading: te(headingKey),
      hasText: te(textKey),
    };
  }).filter((block) => block.hasText);
});

const relatedLinks = computed(() =>
  validSlugs
    .filter((slug) => slug !== pageSlug.value)
    .slice(0, 8)
    .map((slug) => ({ slug, title: t(`infoPages.pages.${slug}.title`) })),
);

const actionHref = computed(() => {
  if (pageSlug.value === "custom-orders") return localePath("/custom-order");
  if (pageSlug.value === "cookies") return localePath("/info/cookie-settings");
  if (pageSlug.value === "cookie-settings") return localePath("/contact");
  if (mailActionSlugs.includes(pageSlug.value))
    return "mailto:info@verthoni.com";
  return localePath("/contact");
});

const isExternalAction = computed(
  () =>
    actionHref.value.startsWith("mailto:") ||
    actionHref.value.startsWith("http"),
);
</script>

<template>
  <main class="bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]">
    <section
      class="mx-auto w-full bg-[color:var(--vt-bg)] px-3 pb-10 pt-[56px] sm:px-8 lg:w-[calc(100%-96px)] lg:max-w-[1540px] lg:px-0 lg:pb-14 lg:pt-[104px]"
    >
      <div
        class="grid overflow-hidden border border-[color:var(--vt-line)] bg-[color:var(--vt-surface)] lg:grid-cols-[0.9fr_1.1fr]"
      >
        <aside
          class="border-b border-[color:var(--vt-line)] bg-[color:var(--vt-bg)] px-4 py-6 sm:px-10 lg:border-b-0 lg:border-r lg:px-12 lg:py-8 xl:px-16"
        >
          <div class="editorial-kicker">{{ t("infoPages.eyebrow") }}</div>
          <h1
            class="mt-5 max-w-[780px] break-words luxury-serif text-[2rem] leading-[1.05] sm:text-6xl xl:text-[5.1rem]"
          >
            {{ t(`${pageKey}.title`) }}
          </h1>
          <p
            class="mt-7 max-w-2xl text-sm leading-7 text-[color:var(--vt-muted)] sm:text-base"
          >
            {{ t(`${pageKey}.description`) }}
          </p>
          <div
            class="mt-8 text-[11px] uppercase tracking-[0.28em] text-[color:var(--vt-muted)]"
          >
            {{ t("infoPages.updated") }}
          </div>

          <div class="mt-10 flex flex-wrap gap-4">
            <a
              v-if="isExternalAction"
              :href="actionHref"
              class="inline-flex border-b border-[color:var(--vt-line-strong)] pb-1 text-[11px] uppercase tracking-[0.3em] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)]"
            >
              {{
                te(`${pageKey}.cta`)
                  ? t(`${pageKey}.cta`)
                  : t("infoPages.contactCta")
              }}
            </a>
            <NuxtLink
              v-else
              :to="actionHref"
              class="inline-flex border-b border-[color:var(--vt-line-strong)] pb-1 text-[11px] uppercase tracking-[0.3em] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)]"
            >
              {{
                te(`${pageKey}.cta`)
                  ? t(`${pageKey}.cta`)
                  : t("infoPages.contactCta")
              }}
            </NuxtLink>
          </div>
        </aside>

        <article class="px-4 py-6 sm:px-10 lg:px-12 lg:py-8 xl:px-16">
          <p class="max-w-3xl text-base leading-8 text-[color:var(--vt-muted)]">
            {{ t("infoPages.intro") }}
          </p>

          <div class="mt-10 grid gap-px bg-[color:var(--vt-line)]">
            <div
              v-for="block in blocks"
              :key="block.textKey"
              class="bg-[color:var(--vt-surface)] p-5 transition hover:bg-[color:var(--vt-surface-elevated)] sm:p-9"
            >
              <div
                class="text-[10px] uppercase tracking-[0.3em] text-[color:var(--vt-gold)]"
              >
                {{ String(block.n).padStart(2, "0") }}
              </div>
              <h2
                v-if="block.hasHeading"
                class="mt-5 luxury-serif text-2xl leading-tight sm:text-3xl"
              >
                {{ t(block.headingKey) }}
              </h2>
              <p
                class="mt-4 text-sm leading-8 text-[color:var(--vt-ivory-soft)] sm:text-base"
              >
                {{ t(block.textKey) }}
              </p>
            </div>
          </div>

          <div class="mt-12 border-t border-[color:var(--vt-line)] pt-8">
            <h2 class="luxury-serif text-3xl leading-tight">
              {{ t("infoPages.sectionsTitle") }}
            </h2>
            <div class="mt-6 grid min-w-0 gap-3 sm:grid-cols-2">
              <NuxtLink
                v-for="link in relatedLinks"
                :key="link.slug"
                :to="localePath(`/info/${link.slug}`)"
                class="min-w-0 break-words border border-[color:var(--vt-line)] bg-[color:var(--vt-bg)] px-4 py-4 text-sm hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)] sm:px-5"
              >
                {{ link.title }}
              </NuxtLink>
            </div>
          </div>

          <NuxtLink
            :to="localePath('/')"
            class="mt-10 inline-flex border-b border-[color:var(--vt-line-strong)] pb-1 text-[11px] uppercase tracking-[0.3em] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)]"
            >{{ t("infoPages.back") }}</NuxtLink
          >
        </article>
      </div>
    </section>
  </main>
</template>
