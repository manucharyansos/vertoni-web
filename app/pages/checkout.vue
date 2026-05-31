<script setup lang="ts">
import { BadgeCheck, CreditCard, Lock, Truck } from "lucide-vue-next";
import PaymentMethodsRow from "~/components/ui/PaymentMethodsRow.vue";
import { useCartStore } from "~/stores/cart";
import { useNotificationsStore } from "~/stores/notifications";

const { t } = useI18n();
const api = useApi();
const cart = useCartStore();
const notifications = useNotificationsStore();
const { syncCart } = useCartSync();
const localePath = useLocalePath();

const form = reactive({
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "Armenia",
  city: "",
  address: "",
  notes: "",
  paymentMethod: "manual",
});

const submitting = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

onMounted(() => {
  cart.init();
  syncCart();
});

const formatPrice = (price: number | string | null | undefined) => {
  if (price === null || price === undefined || price === "") return "";
  return `${price} ֏`;
};

const requiredFieldsFilled = computed(() =>
  Boolean(form.firstName.trim() && form.lastName.trim() && form.phone.trim()),
);

const orderNote = computed(() => {
  return [
    `Payment method: ${form.paymentMethod}`,
    form.country ? `Country: ${form.country}` : null,
    form.city ? `City: ${form.city}` : null,
    form.address ? `Address: ${form.address}` : null,
    form.notes ? `Customer note: ${form.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");
});

const submitOrder = async () => {
  successMessage.value = "";
  errorMessage.value = "";

  if (cart.isEmpty) {
    errorMessage.value = t("cartPage.empty");
    notifications.warning(t("notifications.requiredFieldsTitle"), errorMessage.value);
    return;
  }

  if (!requiredFieldsFilled.value) {
    errorMessage.value = t("checkoutPage.required");
    notifications.warning(t("notifications.requiredFieldsTitle"), errorMessage.value);
    return;
  }

  if (form.paymentMethod === "online") {
    notifications.warning(t("checkoutPage.manualPaymentNotice"));
  }

  submitting.value = true;

  try {
    await syncCart();

    if (cart.isEmpty) {
      throw new Error(t("cartPage.empty"));
    }

    await api("/checkout", {
      method: "POST",
      body: {
        name: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        note: orderNote.value || undefined,
        items: cart.items.map((item) => ({
          product_id: item.product_id,
          variant_id: item.variant_id,
          quantity: item.quantity,
        })),
      },
    });

    cart.clear();
    successMessage.value = t("checkoutPage.success");
    notifications.success(t("checkoutPage.success"));
  } catch (error: any) {
    errorMessage.value =
      error?.data?.message || error?.message || t("checkoutPage.error");
    notifications.error(t("notifications.genericErrorTitle"), errorMessage.value);
  } finally {
    submitting.value = false;
  }
};

const summaryCards = computed(() => [
  {
    icon: Lock,
    title: t("miniCart.securePayments"),
    text: t("checkoutPage.secureText"),
  },
  {
    icon: Truck,
    title: t("miniCart.shipments"),
    text: t("miniCart.shipmentsText"),
  },
  {
    icon: BadgeCheck,
    title: t("checkoutPage.orderReviewTitle"),
    text: t("checkoutPage.orderReviewText"),
  },
]);
</script>

<template>
  <main
    class="min-h-screen"
    :style="{ backgroundColor: 'var(--vt-bg)', color: 'var(--vt-ivory)' }"
  >
    <div
      class="mx-auto max-w-[1460px] px-3 pb-[56px] pt-[72px] sm:px-4 md:px-6 lg:px-8 lg:py-[126px]"
    >
      <div class="mb-8 text-center sm:mb-10 lg:mb-12">
        <div
          class="text-[10px] uppercase tracking-[0.28em]"
          :style="{ color: 'var(--vt-gold-soft)' }"
        >
          VERTONI
        </div>
        <h1
          class="mt-4 text-3xl font-medium tracking-[0.01em] sm:text-4xl lg:text-[2.8rem]"
        >
          {{ t("checkoutPage.title") }}
        </h1>
        <p
          class="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base"
          :style="{ color: 'var(--vt-muted)' }"
        >
          {{ t("checkoutPage.lead") }}
        </p>
      </div>

      <div
        v-if="cart.isEmpty"
        class="mx-auto max-w-3xl border bg-[color:var(--vt-surface-elevated)] px-6 py-12 text-center shadow-[var(--vt-shadow-soft)] sm:px-10"
        :style="{ borderColor: 'var(--vt-line)' }"
      >
        <p class="text-lg" :style="{ color: 'var(--vt-muted)' }">
          {{ t("cartPage.empty") }}
        </p>
        <NuxtLink
          :to="localePath('/shop')"
          class="mt-6 inline-flex min-h-[52px] items-center justify-center px-6 text-sm"
          :style="{ backgroundColor: '#16120f', color: '#f8f3ed' }"
        >
          {{ t("cartPage.continueShopping") }}
        </NuxtLink>
      </div>

      <div
        v-else
        class="grid gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)] xl:items-start"
      >
        <section class="space-y-5">
          <div
            class="border bg-[color:var(--vt-surface-elevated)] p-4 shadow-[var(--vt-shadow-soft)] sm:p-6 lg:p-8"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div class="mb-5 flex items-center gap-3 text-[15px] sm:mb-6">
              <CreditCard class="h-5 w-5" />
              <span>{{ t("checkoutPage.contactDelivery") }}</span>
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
              <label class="grid gap-2 text-sm">
                <span :style="{ color: 'var(--vt-muted)' }">{{
                  t("checkoutPage.firstName")
                }}</span>
                <input
                  v-model="form.firstName"
                  required
                  type="text"
                  class="luxury-input"
                  :placeholder="t('checkoutPage.firstNamePlaceholder')"
                />
              </label>
              <label class="grid gap-2 text-sm">
                <span :style="{ color: 'var(--vt-muted)' }">{{
                  t("checkoutPage.lastName")
                }}</span>
                <input
                  v-model="form.lastName"
                  required
                  type="text"
                  class="luxury-input"
                  :placeholder="t('checkoutPage.lastNamePlaceholder')"
                />
              </label>
              <label class="grid gap-2 text-sm sm:col-span-2">
                <span :style="{ color: 'var(--vt-muted)' }">{{
                  t("checkoutPage.email")
                }}</span>
                <input
                  v-model="form.email"
                  type="email"
                  class="luxury-input"
                  :placeholder="t('checkoutPage.emailPlaceholder')"
                />
              </label>
              <label class="grid gap-2 text-sm sm:col-span-2">
                <span :style="{ color: 'var(--vt-muted)' }">{{
                  t("checkoutPage.phone")
                }}</span>
                <input
                  v-model="form.phone"
                  required
                  type="tel"
                  class="luxury-input"
                  :placeholder="t('checkoutPage.phonePlaceholder')"
                />
              </label>
              <label class="grid gap-2 text-sm">
                <span :style="{ color: 'var(--vt-muted)' }">{{
                  t("checkoutPage.country")
                }}</span>
                <input
                  v-model="form.country"
                  type="text"
                  class="luxury-input"
                  :placeholder="t('checkoutPage.countryPlaceholder')"
                />
              </label>
              <label class="grid gap-2 text-sm">
                <span :style="{ color: 'var(--vt-muted)' }">{{
                  t("checkoutPage.city")
                }}</span>
                <input
                  v-model="form.city"
                  type="text"
                  class="luxury-input"
                  :placeholder="t('checkoutPage.cityPlaceholder')"
                />
              </label>
              <label class="grid gap-2 text-sm sm:col-span-2">
                <span :style="{ color: 'var(--vt-muted)' }">{{
                  t("checkoutPage.address")
                }}</span>
                <input
                  v-model="form.address"
                  type="text"
                  class="luxury-input"
                  :placeholder="t('checkoutPage.addressPlaceholder')"
                />
              </label>
              <label class="grid gap-2 text-sm sm:col-span-2">
                <span :style="{ color: 'var(--vt-muted)' }">{{
                  t("checkoutPage.notes")
                }}</span>
                <textarea
                  v-model="form.notes"
                  rows="4"
                  class="luxury-input resize-none"
                  :placeholder="t('checkoutPage.notesPlaceholder')"
                ></textarea>
              </label>
            </div>
          </div>

          <div
            class="border bg-[color:var(--vt-surface-elevated)] p-4 shadow-[var(--vt-shadow-soft)] sm:p-6 lg:p-8"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div class="text-[15px]">{{ t("checkoutPage.paymentMethod") }}</div>
            <div class="mt-5 grid gap-3">
              <label
                class="flex cursor-pointer items-start gap-3 border p-4"
                :style="
                  form.paymentMethod === 'online'
                    ? {
                        borderColor: 'var(--vt-gold)',
                        backgroundColor:
                          'color-mix(in srgb, var(--vt-gold) 7%, transparent)',
                      }
                    : { borderColor: 'var(--vt-line)' }
                "
              >
                <input
                  v-model="form.paymentMethod"
                  value="online"
                  type="radio"
                  class="mt-1"
                />
                <div class="min-w-0 flex-1">
                  <div class="font-medium">
                    {{ t("checkoutPage.onlinePayment") }}
                  </div>
                  <div
                    class="mt-2 text-sm leading-6"
                    :style="{ color: 'var(--vt-muted)' }"
                  >
                    {{ t("checkoutPage.onlinePaymentText") }}
                  </div>
                  <div class="mt-3"><PaymentMethodsRow compact /></div>
                </div>
              </label>

              <label
                class="flex cursor-pointer items-start gap-3 border p-4"
                :style="
                  form.paymentMethod === 'manual'
                    ? {
                        borderColor: 'var(--vt-gold)',
                        backgroundColor:
                          'color-mix(in srgb, var(--vt-gold) 7%, transparent)',
                      }
                    : { borderColor: 'var(--vt-line)' }
                "
              >
                <input
                  v-model="form.paymentMethod"
                  value="manual"
                  type="radio"
                  class="mt-1"
                />
                <div class="min-w-0 flex-1">
                  <div class="font-medium">
                    {{ t("checkoutPage.manualConfirmation") }}
                  </div>
                  <div
                    class="mt-2 text-sm leading-6"
                    :style="{ color: 'var(--vt-muted)' }"
                  >
                    {{ t("checkoutPage.manualConfirmationText") }}
                  </div>
                </div>
              </label>
            </div>
          </div>
        </section>

        <aside class="space-y-5 xl:sticky xl:top-[118px]">
          <section
            class="border bg-[color:var(--vt-surface-elevated)] p-4 shadow-[var(--vt-shadow-soft)] sm:p-6"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div class="flex items-center justify-between text-[15px]">
              <span :style="{ color: 'var(--vt-muted)' }">{{
                t("cartPage.itemsCount")
              }}</span>
              <span class="text-xl">{{ cart.count }}</span>
            </div>

            <div
              class="mt-5 space-y-4 border-t pt-5"
              :style="{ borderColor: 'var(--vt-line)' }"
            >
              <div
                v-for="item in cart.items"
                :key="`${item.product_id}-${item.variant_id ?? 'base'}-checkout`"
                class="grid grid-cols-[76px_minmax(0,1fr)] gap-3"
              >
                <NuxtLink
                  :to="localePath(`/products/${item.slug}`)"
                  class="block h-[92px] overflow-hidden bg-[color:var(--vt-surface-soft)]"
                >
                  <img
                    v-if="item.image"
                    :src="item.image"
                    :alt="item.name"
                    class="h-full w-full object-cover"
                  />
                </NuxtLink>
                <div class="min-w-0">
                  <NuxtLink
                    :to="localePath(`/products/${item.slug}`)"
                    class="line-clamp-2 text-[15px] leading-6"
                    :style="{ color: 'var(--vt-ivory)' }"
                  >
                    {{ item.name }}
                  </NuxtLink>
                  <div
                    class="mt-1 text-sm"
                    :style="{ color: 'var(--vt-muted)' }"
                  >
                    {{ t("miniCart.quantity") }}: {{ item.quantity }}
                  </div>
                  <div class="mt-2 text-[15px] font-medium">
                    {{ formatPrice(item.price) }}
                  </div>
                </div>
              </div>
            </div>

            <div
              class="mt-5 space-y-4 border-t pt-5"
              :style="{ borderColor: 'var(--vt-line)' }"
            >
              <div class="flex items-center justify-between text-[15px]">
                <span :style="{ color: 'var(--vt-muted)' }">{{
                  t("cartPage.subtotal")
                }}</span>
                <span>{{ formatPrice(cart.subtotal) }}</span>
              </div>
              <div class="flex items-center justify-between text-[15px]">
                <span :style="{ color: 'var(--vt-muted)' }">{{
                  t("checkoutPage.shipping")
                }}</span>
                <span>—</span>
              </div>
              <div
                class="flex items-center justify-between border-t pt-4 text-xl"
                :style="{ borderColor: 'var(--vt-line)' }"
              >
                <span>{{ t("cartPage.total") }}</span>
                <span>{{ formatPrice(cart.subtotal) }}</span>
              </div>
            </div>

            <div
              v-if="successMessage"
              class="mt-5 border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
            >
              {{ successMessage }}
            </div>

            <div
              v-if="errorMessage"
              class="mt-5 border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
            >
              {{ errorMessage }}
            </div>

            <button
              type="button"
              class="mt-5 inline-flex min-h-[54px] w-full items-center justify-center px-5 text-base disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-[58px] sm:text-lg"
              :style="{ backgroundColor: '#16120f', color: '#f8f3ed' }"
              :disabled="submitting || cart.isEmpty"
              @click="submitOrder"
            >
              {{ submitting ? t("checkoutPage.submitting") : t("checkoutPage.placeOrder") }}
            </button>

            <NuxtLink
              :to="localePath('/cart')"
              class="mt-3 inline-flex min-h-[50px] w-full items-center justify-center border px-5 text-sm"
              :style="{
                borderColor: 'var(--vt-line)',
                color: 'var(--vt-ivory)',
              }"
            >
              {{ t("checkoutPage.backToCart") }}
            </NuxtLink>
          </section>

          <section
            class="border bg-[color:var(--vt-surface-elevated)] p-4 shadow-[var(--vt-shadow-soft)] sm:p-6"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div class="flex items-center gap-3 text-[15px]">
              <Lock class="h-5 w-5" />
              <span>{{ t("miniCart.securePayments") }}</span>
            </div>
            <div class="mt-4"><PaymentMethodsRow /></div>
          </section>

          <section class="grid gap-4">
            <div
              v-for="item in summaryCards"
              :key="item.title"
              class="border bg-[color:var(--vt-surface-elevated)] p-4 shadow-[var(--vt-shadow-soft)] sm:p-5"
              :style="{ borderColor: 'var(--vt-line)' }"
            >
              <div class="flex items-center gap-3 text-[15px]">
                <component :is="item.icon" class="h-5 w-5" />
                <span>{{ item.title }}</span>
              </div>
              <p
                class="mt-3 text-sm leading-7"
                :style="{ color: 'var(--vt-muted)' }"
              >
                {{ item.text }}
              </p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  </main>
</template>
