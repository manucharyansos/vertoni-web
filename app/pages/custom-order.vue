<script setup lang="ts">
import { useNotificationsStore } from "~/stores/notifications";
const { t } = useI18n();
const api = useApi();
const localePath = useLocalePath();
const locale = useLocaleState();
const route = useRoute();
const notifications = useNotificationsStore();

const submitting = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

const form = reactive({
  product_id: route.query.product_id
    ? Number(route.query.product_id)
    : (null as number | null),
  name: "",
  phone: "",
  email: "",
  preferred_contact_method: "phone",
  title: typeof route.query.product === "string" ? route.query.product : "",
  description: "",
  quantity: 1,
  size: "",
  color: "",
  budget: "",
  deadline: "",
});

const resetForm = () => {
  form.product_id = null;
  form.name = "";
  form.phone = "";
  form.email = "";
  form.preferred_contact_method = "phone";
  form.title = "";
  form.description = "";
  form.quantity = 1;
  form.size = "";
  form.color = "";
  form.budget = "";
  form.deadline = "";
};

const submitForm = async () => {
  successMessage.value = "";
  errorMessage.value = "";
  submitting.value = true;

  try {
    await api("/custom-orders", {
      method: "POST",
      body: {
        ...form,
        product_id: form.product_id || undefined,
        locale: locale.value,
      },
    });

    successMessage.value = t("customOrderPage.success");
    notifications.success(t("customOrderPage.successTitle"), successMessage.value);
    resetForm();
  } catch (error: any) {
    errorMessage.value = error?.data?.message || t("customOrderPage.error");
    notifications.error(t("notifications.genericErrorTitle"), errorMessage.value);
  } finally {
    submitting.value = false;
  }
};
</script>

<template>
  <main class="bg-[color:var(--vt-bg)] text-[color:var(--vt-ivory)]">
    <section
      class="mx-auto grid min-h-screen w-full border-b border-[color:var(--vt-line)] bg-[color:var(--vt-bg)] lg:w-[calc(100%-96px)] lg:max-w-[1540px] lg:grid-cols-[0.96fr_1.04fr] 2xl:max-w-[1560px]"
    >
      <aside
        class="relative min-h-[64vh] overflow-hidden bg-[color:var(--vt-soft)] lg:min-h-[86vh]"
      >
        <img
          src="/images/home/hero-main.jpg"
          :alt="t('customOrderPage.title')"
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div
          class="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,8,7,0.03)_0%,rgba(9,8,7,0.14)_55%,rgba(9,8,7,0.46)_100%)]"
        />

        <div
          class="relative z-10 flex min-h-[64vh] flex-col justify-end px-6 pb-10 pt-[calc(var(--vt-header-height)+2rem)] text-white sm:px-10 lg:min-h-[86vh] lg:px-14 lg:pb-14 xl:px-20"
        >
          <div class="max-w-[820px]">
            <div
              class="mb-6 text-[11px] uppercase tracking-[0.42em] text-white/76"
            >
              {{ t("customOrderPage.eyebrow") }}
            </div>

            <h1
              class="luxury-serif text-5xl leading-[0.94] sm:text-6xl xl:text-[6.2rem]"
            >
              {{ t("customOrderPage.title") }}
            </h1>

            <p
              class="mt-7 max-w-[650px] text-sm leading-7 text-white/80 sm:text-base"
            >
              {{ t("customOrderPage.text") }}
            </p>
          </div>
        </div>
      </aside>

      <section
        class="flex min-h-[86vh] items-center bg-[color:var(--vt-surface)] px-5 py-12 sm:px-8 lg:px-12 lg:py-[calc(var(--vt-header-height)+2rem)] xl:px-16"
      >
        <div class="mx-auto w-full max-w-[780px]">
          <div
            class="mb-8 flex flex-col justify-between gap-4 border-b border-[color:var(--vt-line)] pb-6 md:flex-row md:items-end"
          >
            <div>
              <div class="editorial-kicker">
                {{ t("customOrderPage.formEyebrow") }}
              </div>
              <h2
                class="mt-3 luxury-serif text-3xl leading-tight sm:text-4xl xl:text-5xl"
              >
                {{ t("customOrderPage.formTitle") }}
              </h2>
            </div>

            <NuxtLink
              :to="localePath('/shop')"
              class="inline-flex border-b border-[color:var(--vt-line-strong)] pb-1 text-[11px] uppercase tracking-[0.28em] text-[color:var(--vt-muted)] hover:text-[color:var(--vt-ivory)]"
            >
              {{ t("customOrderPage.backToShop") }}
            </NuxtLink>
          </div>

          <div
            class="mb-8 grid gap-px bg-[color:var(--vt-line)] sm:grid-cols-3"
          >
            <div class="bg-[color:var(--vt-surface)] p-5">
              <div
                class="text-[10px] uppercase tracking-[0.3em] text-[color:var(--vt-gold)]"
              >
                01
              </div>
              <p class="mt-3 text-sm leading-6 text-[color:var(--vt-muted)]">
                {{ t("customOrderPage.stepOne") }}
              </p>
            </div>
            <div class="bg-[color:var(--vt-surface)] p-5">
              <div
                class="text-[10px] uppercase tracking-[0.3em] text-[color:var(--vt-gold)]"
              >
                02
              </div>
              <p class="mt-3 text-sm leading-6 text-[color:var(--vt-muted)]">
                {{ t("customOrderPage.stepTwo") }}
              </p>
            </div>
            <div class="bg-[color:var(--vt-surface)] p-5">
              <div
                class="text-[10px] uppercase tracking-[0.3em] text-[color:var(--vt-gold)]"
              >
                03
              </div>
              <p class="mt-3 text-sm leading-6 text-[color:var(--vt-muted)]">
                {{ t("customOrderPage.stepThree") }}
              </p>
            </div>
          </div>

          <form class="grid gap-4" @submit.prevent="submitForm">
            <div class="grid gap-4 md:grid-cols-2">
              <label class="grid gap-2 text-sm">
                <span
                  class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                  >{{ t("customOrderPage.name") }}</span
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
                  >{{ t("customOrderPage.phone") }}</span
                >
                <input
                  v-model="form.phone"
                  required
                  class="luxury-input"
                  type="tel"
                />
              </label>
            </div>

            <div class="grid gap-4 md:grid-cols-2">
              <label class="grid gap-2 text-sm">
                <span
                  class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                  >{{ t("customOrderPage.email") }}</span
                >
                <input v-model="form.email" class="luxury-input" type="email" />
              </label>

              <label class="grid gap-2 text-sm">
                <span
                  class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                  >{{ t("customOrderPage.contactMethod") }}</span
                >
                <select
                  v-model="form.preferred_contact_method"
                  class="luxury-input"
                >
                  <option value="phone">
                    {{ t("customOrderPage.phoneOption") }}
                  </option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="email">Email</option>
                </select>
              </label>
            </div>

            <label class="grid gap-2 text-sm">
              <span
                class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                >{{ t("customOrderPage.orderTitle") }}</span
              >
              <input v-model="form.title" class="luxury-input" type="text" />
            </label>

            <label class="grid gap-2 text-sm">
              <span
                class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                >{{ t("customOrderPage.descriptionLabel") }}</span
              >
              <textarea
                v-model="form.description"
                required
                rows="5"
                class="luxury-input min-h-[138px] py-4"
                :placeholder="t('customOrderPage.descriptionPlaceholder')"
              />
            </label>

            <div class="grid gap-4 md:grid-cols-4">
              <label class="grid gap-2 text-sm">
                <span
                  class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                  >{{ t("customOrderPage.quantity") }}</span
                >
                <input
                  v-model="form.quantity"
                  min="1"
                  class="luxury-input"
                  type="number"
                />
              </label>

              <label class="grid gap-2 text-sm">
                <span
                  class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                  >{{ t("customOrderPage.size") }}</span
                >
                <input v-model="form.size" class="luxury-input" type="text" />
              </label>

              <label class="grid gap-2 text-sm">
                <span
                  class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                  >{{ t("customOrderPage.color") }}</span
                >
                <input v-model="form.color" class="luxury-input" type="text" />
              </label>

              <label class="grid gap-2 text-sm">
                <span
                  class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                  >{{ t("customOrderPage.deadline") }}</span
                >
                <input
                  v-model="form.deadline"
                  class="luxury-input"
                  type="date"
                />
              </label>
            </div>

            <label class="grid gap-2 text-sm">
              <span
                class="uppercase tracking-[0.18em] text-[11px] text-[color:var(--vt-muted)]"
                >{{ t("customOrderPage.budget") }}</span
              >
              <input
                v-model="form.budget"
                min="0"
                class="luxury-input"
                type="number"
              />
            </label>

            <div
              v-if="successMessage"
              class="border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700"
            >
              {{ successMessage }}
            </div>

            <div
              v-if="errorMessage"
              class="border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700"
            >
              {{ errorMessage }}
            </div>

            <button
              type="submit"
              class="mt-3 inline-flex border-b border-[color:var(--vt-line-strong)] pb-1 text-left text-[11px] uppercase tracking-[0.32em] text-[color:var(--vt-ivory)] hover:border-[color:var(--vt-gold)] hover:text-[color:var(--vt-gold)] disabled:opacity-60"
              :disabled="submitting"
            >
              {{
                submitting ? t("common.loading") : t("customOrderPage.submit")
              }}
            </button>
          </form>
        </div>
      </section>
    </section>
  </main>
</template>
