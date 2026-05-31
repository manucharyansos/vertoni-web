<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();

const principles = computed(() => [
  {
    title: t("aboutPage.principles.material.title"),
    text: t("aboutPage.principles.material.text"),
  },
  {
    title: t("aboutPage.principles.craft.title"),
    text: t("aboutPage.principles.craft.text"),
  },
  {
    title: t("aboutPage.principles.order.title"),
    text: t("aboutPage.principles.order.text"),
  },
]);

const processSteps = computed(() => [
  t("aboutPage.process.step1"),
  t("aboutPage.process.step2"),
  t("aboutPage.process.step3"),
  t("aboutPage.process.step4"),
]);
</script>

<template>
  <main class="bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]">
    <section
      class="relative overflow-hidden border-b border-[color:var(--vt-line)] pt-[54px] lg:pt-[100px]"
    >
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_80%_12%,rgba(161,125,77,0.18),transparent_34%),linear-gradient(180deg,var(--vt-surface-elevated),var(--vt-bg))]"
      />
      <div
        class="relative mx-auto grid max-w-[1540px] gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-12 lg:py-14 xl:px-16"
      >
        <div class="flex flex-col justify-end">
          <div class="editorial-kicker">{{ t("aboutPage.eyebrow") }}</div>
          <h1
            class="mt-5 luxury-serif text-[2.7rem] leading-[0.98] sm:text-[4.4rem] lg:text-[5.3rem]"
          >
            {{ t("aboutPage.title") }}
          </h1>
          <p
            class="mt-7 max-w-2xl text-sm leading-7 sm:text-base"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("aboutPage.lead") }}
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink
              :to="localePath('/shop')"
              class="luxury-button luxury-button--solid"
            >
              {{ t("common.catalog") }}
            </NuxtLink>
            <NuxtLink
              :to="localePath('/custom-order')"
              class="luxury-button luxury-button--ghost"
            >
              {{ t("common.bespokeRequest") }}
            </NuxtLink>
          </div>
        </div>

        <div
          class="grid min-h-[320px] border border-[color:var(--vt-line)] bg-[color:var(--vt-surface)] p-3 sm:min-h-[420px] sm:p-4 lg:min-h-[500px]"
        >
          <div class="relative overflow-hidden">
            <img
              src="/images/vertoni-og.png"
              alt="Vertoni"
              class="h-full w-full object-cover opacity-80"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
            />
            <div class="absolute bottom-5 left-5 right-5">
              <div
                class="text-[10px] uppercase tracking-[0.32em] text-white/70"
              >
                VERTONI
              </div>
              <div
                class="mt-3 max-w-xl luxury-serif text-3xl leading-tight text-white sm:text-4xl"
              >
                {{ t("aboutPage.visualTitle") }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section
      class="mx-auto max-w-[1540px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16 xl:px-16"
    >
      <div
        class="grid gap-px overflow-hidden border border-[color:var(--vt-line)] bg-[color:var(--vt-line)] lg:grid-cols-3"
      >
        <article
          v-for="item in principles"
          :key="item.title"
          class="bg-[color:var(--vt-surface-elevated)] p-7 sm:p-9 lg:p-10"
        >
          <div
            class="text-[10px] uppercase tracking-[0.3em]"
            :style="{ color: 'var(--vt-gold-soft)' }"
          >
            VERTONI
          </div>
          <h2 class="mt-5 luxury-serif text-3xl leading-tight">
            {{ item.title }}
          </h2>
          <p
            class="mt-5 text-sm leading-7"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ item.text }}
          </p>
        </article>
      </div>
    </section>

    <section
      class="border-y border-[color:var(--vt-line)] bg-[color:var(--vt-surface-elevated)]"
    >
      <div
        class="mx-auto grid max-w-[1540px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 lg:py-16 xl:px-16"
      >
        <div>
          <div class="editorial-kicker">
            {{ t("aboutPage.process.eyebrow") }}
          </div>
          <h2 class="mt-5 luxury-serif text-4xl leading-tight sm:text-5xl">
            {{ t("aboutPage.process.title") }}
          </h2>
          <p
            class="mt-6 max-w-xl text-sm leading-7 sm:text-base"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("aboutPage.process.text") }}
          </p>
        </div>

        <div class="grid gap-4">
          <div
            v-for="(step, index) in processSteps"
            :key="step"
            class="grid grid-cols-[56px_1fr] gap-4 border border-[color:var(--vt-line)] bg-[color:var(--vt-bg)] p-5 sm:grid-cols-[72px_1fr] sm:p-6"
          >
            <div
              class="luxury-serif text-3xl"
              :style="{ color: 'var(--vt-gold-soft)' }"
            >
              {{ String(index + 1).padStart(2, "0") }}
            </div>
            <p
              class="text-sm leading-7 sm:text-base"
              :style="{ color: 'var(--vt-ivory-soft)' }"
            >
              {{ step }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section
      class="mx-auto max-w-[1540px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16 xl:px-16"
    >
      <div
        class="border border-[color:var(--vt-line)] bg-[color:var(--vt-surface)] p-7 text-center sm:p-10 lg:p-14"
      >
        <div class="editorial-kicker">{{ t("aboutPage.cta.eyebrow") }}</div>
        <h2
          class="mx-auto mt-5 max-w-4xl luxury-serif text-4xl leading-tight sm:text-5xl"
        >
          {{ t("aboutPage.cta.title") }}
        </h2>
        <p
          class="mx-auto mt-6 max-w-2xl text-sm leading-7 sm:text-base"
          :style="{ color: 'var(--vt-muted)' }"
        >
          {{ t("aboutPage.cta.text") }}
        </p>
        <NuxtLink
          :to="localePath('/contact')"
          class="luxury-button luxury-button--solid mt-8"
        >
          {{ t("nav.contact") }}
        </NuxtLink>
      </div>
    </section>
  </main>
</template>
