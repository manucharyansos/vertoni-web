<script setup lang="ts">
import type { HomeSection } from "~/types";

const props = defineProps<{
  sections: HomeSection[];
}>();

const { t } = useI18n();
const localePath = useLocalePath();

const failedVideoKeys = ref<Set<string>>(new Set());

const sectionVideoKey = (section: HomeSection) =>
  `${section.id || section.key || 'section'}:${section.video || ''}`;

const hasWorkingVideo = (section: HomeSection) =>
  Boolean(section.video) && !failedVideoKeys.value.has(sectionVideoKey(section));

const markVideoFailed = (section: HomeSection) => {
  const next = new Set(failedVideoKeys.value);
  next.add(sectionVideoKey(section));
  failedVideoKeys.value = next;
};

const isSplitSectionValue = (
  section: HomeSection & { key?: string | null; type?: string | null },
) => {
  return (
    section.layout === "split" ||
    section.type === "editorial_split" ||
    section.key === "atelier-feature"
  );
};

const fallbackSplitSection = computed<HomeSection>(() => ({
  id: -900001,
  key: "atelier-feature",
  type: "editorial_split",
  eyebrow: t("splitFeature.eyebrow"),
  title: t("splitFeature.title"),
  description: t("splitFeature.text"),
  button_text: t("splitFeature.button"),
  button_link: "/shop",
  image: "/images/home/hero-side.jpg",
  mobile_image: "/images/home/hero-side.jpg",
  layout: "split",
  text_position: "center",
  theme: "light",
  sort_order: 999,
  is_active: true,
}));

const displaySections = computed(() => {
  const sections = props.sections || [];
  const hasSplit = sections.some((section) => isSplitSectionValue(section));
  if (hasSplit) return sections;
  return [fallbackSplitSection.value, ...sections];
});

const resolveLink = (
  section: HomeSection & { button_link?: string | null },
) => {
  if (section.button_link) return section.button_link;
  if (section.category?.slug) return `/shop/${section.category.slug}`;
  return "/shop";
};

const resolveTo = (section: HomeSection) => {
  const link = resolveLink(section);
  return link.startsWith("http") ||
    link.startsWith("mailto:") ||
    link.startsWith("tel:")
    ? link
    : localePath(link);
};

const sectionTextClass = (section: HomeSection) => {
  if (section.text_position === "bottom_left")
    return "items-end justify-start text-left";
  if (section.text_position === "center")
    return "items-center justify-center text-center";
  return "items-end justify-center text-center";
};
</script>

<template>
  <div class="bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]">
    <section
      v-for="section in displaySections"
      :key="section.id"
      class="border-t border-[color:var(--vt-line)] bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]"
    >
      <template v-if="isSplitSectionValue(section)">
        <div
          class="mx-auto grid w-[calc(100%-32px)] max-w-[1540px] bg-[color:var(--vt-bg)] py-8 sm:w-[calc(100%-48px)] lg:min-h-[78vh] lg:w-[calc(100%-96px)] lg:grid-cols-[0.96fr_1.04fr] lg:py-11 xl:py-12 2xl:max-w-[1560px]"
        >
          <NuxtLink
            :to="resolveTo(section)"
            class="group relative min-h-[58vh] overflow-hidden bg-[color:var(--vt-surface-soft)] lg:min-h-[74vh]"
          >
            <video
              v-if="hasWorkingVideo(section)"
              :src="section.video || undefined"
              :poster="section.image || section.mobile_image || undefined"
              class="absolute inset-0 h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.02]"
              autoplay
              muted
              loop
              playsinline
              preload="metadata"
              @error="markVideoFailed(section)"
            />
            <picture v-else>
              <source
                v-if="section.mobile_image"
                :srcset="section.mobile_image"
                media="(max-width: 768px)"
              />
              <img
                v-if="section.image || section.mobile_image"
                :src="section.image || section.mobile_image || ''"
                :alt="section.title || 'Vertoni editorial'"
                class="absolute inset-0 h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.02]"
              />
            </picture>
          </NuxtLink>

          <div
            class="flex min-h-[44vh] items-center justify-center bg-[color:var(--vt-bg)] px-4 py-12 text-center sm:px-10 lg:min-h-[74vh] lg:px-14 xl:px-20"
          >
            <div class="mx-auto max-w-[590px]">
              <div
                v-if="section.eyebrow"
                class="mb-5 text-[11px] uppercase tracking-[0.28em] text-[color:var(--vt-muted)]"
              >
                {{ section.eyebrow }}
              </div>

              <h2
                class="inline bg-[color:var(--vt-surface-soft)] box-decoration-clone px-2 text-[27px] font-light leading-[1.25] tracking-[0.08em] text-[color:var(--vt-ivory)] md:text-[31px]"
              >
                {{ section.title }}
              </h2>

              <p
                v-if="section.description"
                class="mx-auto mt-7 max-w-[560px] text-[16px] font-light leading-[1.9] tracking-[0.035em] text-[color:var(--vt-muted)] md:text-[18px]"
              >
                {{ section.description }}
              </p>

              <NuxtLink
                :to="resolveTo(section)"
                class="mt-8 inline-flex border-b border-[color:var(--vt-line-strong)] pb-1 text-[15px] font-light tracking-[0.05em] text-[color:var(--vt-ivory)] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)]"
              >
                {{ section.button_text || t("common.discover") }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </template>

      <template v-else>
        <section
          class="relative min-h-screen overflow-hidden bg-black text-white"
        >
          <video
            v-if="hasWorkingVideo(section)"
            :src="section.video || undefined"
            :poster="section.image || section.mobile_image || undefined"
            class="absolute inset-0 h-full w-full object-cover"
            autoplay
            muted
            loop
            playsinline
            preload="metadata"
            @error="markVideoFailed(section)"
          />
          <picture v-else>
            <source
              v-if="section.mobile_image"
              :srcset="section.mobile_image"
              media="(max-width: 768px)"
            />
            <img
              v-if="section.image || section.mobile_image"
              :src="section.image || section.mobile_image || ''"
              :alt="section.title || 'Vertoni editorial'"
              class="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
          <div
            class="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.22)_40%,rgba(0,0,0,0.58)_100%)]"
          />

          <div
            class="relative z-10 flex min-h-screen px-6 pb-16 pt-[calc(var(--vt-header-height)+2rem)] sm:px-10 lg:px-16 xl:px-24"
            :class="sectionTextClass(section)"
          >
            <div class="max-w-[860px] pb-4 lg:pb-10">
              <div
                v-if="section.eyebrow"
                class="mb-6 text-[11px] uppercase tracking-[0.42em] text-white/78"
              >
                {{ section.eyebrow }}
              </div>
              <h2
                class="luxury-serif text-5xl leading-[0.96] sm:text-6xl lg:text-7xl xl:text-[6rem]"
              >
                {{ section.title }}
              </h2>
              <p
                v-if="section.description"
                class="mx-auto mt-7 max-w-[760px] text-base leading-8 text-white/82"
              >
                {{ section.description }}
              </p>
              <NuxtLink
                :to="resolveTo(section)"
                class="mt-10 inline-flex border-b border-white/70 pb-1 text-[11px] uppercase tracking-[0.32em] text-white"
              >
                {{ section.button_text || t("common.discover") }}
              </NuxtLink>
            </div>
          </div>
        </section>
      </template>
    </section>
  </div>
</template>
