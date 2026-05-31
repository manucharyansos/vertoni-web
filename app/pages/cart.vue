<script setup lang="ts">
import { CreditCard, Truck } from "lucide-vue-next";
import PaymentMethodsRow from "~/components/ui/PaymentMethodsRow.vue";
import { useCartStore } from "~/stores/cart";
import { useNotificationsStore } from "~/stores/notifications";

const { t } = useI18n();
const cart = useCartStore();
const notifications = useNotificationsStore();
const { syncCart } = useCartSync();
const localePath = useLocalePath();

onMounted(() => {
  cart.init();
  syncCart();
});

const formatPrice = (price: number | string | null | undefined) => {
  if (price === null || price === undefined || price === "") return "";
  return `${price} ֏`;
};
const removeCartItem = (productId: number, variantId: number | null) => {
  cart.removeItem(productId, variantId);
  notifications.success(t("notifications.cartRemoved"));
};

</script>

<template>
  <main
    class="min-h-screen"
    :style="{ backgroundColor: 'var(--vt-soft)', color: 'var(--vt-ivory)' }"
  >
    <div
      class="mx-auto max-w-[1460px] px-3 pb-[56px] pt-[72px] sm:px-4 md:px-6 lg:px-8 lg:py-[132px]"
    >
      <div class="mb-6 text-center sm:mb-10 lg:mb-14">
        <h1 class="text-2xl font-medium tracking-[0.01em] sm:text-4xl">
          {{ t("miniCart.title") }}
        </h1>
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
        class="grid min-w-0 gap-5 sm:gap-8 xl:grid-cols-[minmax(0,1.7fr)_minmax(360px,0.78fr)] xl:items-start"
      >
        <section
          class="min-w-0 border bg-[color:var(--vt-surface-elevated)] p-3 shadow-[var(--vt-shadow-soft)] sm:p-7 lg:p-8"
          :style="{ borderColor: 'var(--vt-line)' }"
        >
          <div
            class="mb-4 text-[10px] uppercase tracking-[0.22em] sm:mb-7 sm:text-[11px]"
            :style="{ color: 'var(--vt-muted)' }"
          >
            {{ t("miniCart.selection") }}
          </div>

          <div class="space-y-4 sm:space-y-8">
            <div
              v-for="item in cart.items"
              :key="`${item.product_id}-${item.variant_id ?? 'base'}`"
              class="grid grid-cols-[112px_minmax(0,1fr)] gap-3 border-b pb-5 sm:grid-cols-[250px_minmax(0,1fr)] sm:gap-6 sm:pb-8"
              :style="{ borderColor: 'var(--vt-line)' }"
            >
              <NuxtLink
                :to="localePath(`/products/${item.slug}`)"
                class="block h-[132px] w-[112px] overflow-hidden bg-[color:var(--vt-surface-soft)] sm:h-auto sm:w-auto sm:aspect-square"
              >
                <img
                  v-if="item.image"
                  :src="item.image"
                  :alt="item.name"
                  class="h-full w-full object-cover"
                />
              </NuxtLink>

              <div class="flex min-w-0 flex-col justify-between gap-3 sm:gap-5">
                <div>
                  <NuxtLink
                    :to="localePath(`/products/${item.slug}`)"
                    class="block break-words text-[15px] leading-5 sm:text-[1.9rem] sm:leading-tight lg:text-[2rem]"
                    :style="{ color: 'var(--vt-ivory)' }"
                  >
                    {{ item.name }}
                  </NuxtLink>
                  <div
                    class="mt-2 text-base font-medium sm:mt-4 sm:text-2xl"
                    :style="{ color: 'var(--vt-ivory)' }"
                  >
                    {{ formatPrice(item.price) }}
                  </div>

                  <div
                    class="mt-3 space-y-2 text-[13px] sm:mt-6 sm:space-y-3 sm:text-[15px]"
                    :style="{ color: 'var(--vt-ivory-soft)' }"
                  >
                    <div v-if="item.color">
                      {{ t("cartPage.color") }}: {{ item.color }}
                    </div>
                    <div v-if="item.size">
                      {{ t("cartPage.size") }}: {{ item.size }}
                    </div>
                    <div class="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span>{{ t("miniCart.quantity") }}:</span>
                      <div
                        class="inline-flex items-center gap-1 rounded-full border px-1 py-1 sm:px-2"
                        :style="{ borderColor: 'var(--vt-line)' }"
                      >
                        <button
                          type="button"
                          class="flex h-8 w-8 items-center justify-center text-lg sm:h-9 sm:w-9"
                          :style="{ color: 'var(--vt-ivory)' }"
                          @click="
                            cart.decrease(item.product_id, item.variant_id)
                          "
                        >
                          −
                        </button>
                        <span
                          class="min-w-[24px] text-center sm:min-w-[30px]"
                          >{{ item.quantity }}</span
                        >
                        <button
                          type="button"
                          class="flex h-8 w-8 items-center justify-center text-lg sm:h-9 sm:w-9"
                          :style="{ color: 'var(--vt-ivory)' }"
                          @click="
                            cart.increase(item.product_id, item.variant_id)
                          "
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  class="flex flex-wrap items-center gap-2 text-[13px] sm:gap-3 sm:text-[15px]"
                  :style="{ color: 'var(--vt-ivory-soft)' }"
                >
                  <NuxtLink
                    :to="localePath(`/products/${item.slug}`)"
                    class="border-b pb-0.5"
                    :style="{ borderColor: 'var(--vt-line-strong)' }"
                    >{{ t("miniCart.edit") }}</NuxtLink
                  >
                  <span>|</span>
                  <button
                    type="button"
                    class="border-b pb-0.5"
                    :style="{ borderColor: 'var(--vt-line-strong)' }"
                    @click="removeCartItem(item.product_id, item.variant_id)"
                  >
                    {{ t("cartPage.remove") }}
                  </button>
                  <span class="hidden sm:inline">|</span>
                  <button
                    type="button"
                    class="hidden border-b pb-0.5 sm:inline"
                    :style="{ borderColor: 'var(--vt-line-strong)' }"
                  >
                    {{ t("miniCart.moveToWishlist") }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <NuxtLink
            :to="localePath('/checkout')"
            class="mt-5 inline-flex min-h-[52px] w-full items-center justify-center px-5 text-base sm:mt-8 sm:min-h-[58px] sm:px-6 sm:text-lg"
            :style="{ backgroundColor: '#16120f', color: '#f8f3ed' }"
          >
            {{ t("cartPage.checkout") }}
          </NuxtLink>
        </section>

        <aside class="min-w-0 space-y-4 sm:space-y-6">
          <section
            class="min-w-0 border bg-[color:var(--vt-surface-elevated)] p-4 shadow-[var(--vt-shadow-soft)] sm:p-6"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div class="flex items-center justify-between text-[15px]">
              <span :style="{ color: 'var(--vt-muted)' }">{{
                t("cartPage.subtotal")
              }}</span>
              <span
                class="text-xl sm:text-[1.8rem]"
                :style="{ color: 'var(--vt-ivory)' }"
                >{{ formatPrice(cart.subtotal) }}</span
              >
            </div>

            <div
              class="mt-5 flex items-center justify-between border-t pt-4 text-[14px] sm:mt-6 sm:pt-5 sm:text-[15px]"
              :style="{ borderColor: 'var(--vt-line)' }"
            >
              <span :style="{ color: 'var(--vt-muted)' }">{{
                t("miniCart.salesTax")
              }}</span>
              <span :style="{ color: 'var(--vt-ivory)' }">{{
                formatPrice(0)
              }}</span>
            </div>

            <div
              class="mt-5 flex items-center justify-between border-t pt-5 text-xl sm:text-[1.9rem]"
              :style="{ borderColor: 'var(--vt-line)' }"
            >
              <span>{{ t("cartPage.total") }}</span>
              <span>{{ formatPrice(cart.subtotal) }}</span>
            </div>

            <NuxtLink
              :to="localePath('/checkout')"
              class="mt-5 inline-flex min-h-[52px] w-full items-center justify-center px-5 text-base sm:mt-6 sm:min-h-[58px] sm:px-6 sm:text-lg"
              :style="{ backgroundColor: '#16120f', color: '#f8f3ed' }"
            >
              {{ t("cartPage.checkout") }}
            </NuxtLink>
          </section>

          <section
            class="min-w-0 border bg-[color:var(--vt-surface-elevated)] p-4 shadow-[var(--vt-shadow-soft)] sm:p-6"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div class="flex items-center gap-3 text-[15px]">
              <CreditCard class="h-5 w-5" />
              <span>{{ t("miniCart.securePayments") }}</span>
            </div>
            <div class="mt-4 sm:mt-5">
              <PaymentMethodsRow compact />
            </div>
          </section>

          <section
            class="min-w-0 border bg-[color:var(--vt-surface-elevated)] p-4 shadow-[var(--vt-shadow-soft)] sm:p-6"
            :style="{ borderColor: 'var(--vt-line)' }"
          >
            <div class="flex items-center gap-3 text-[15px]">
              <Truck class="h-5 w-5" />
              <span>{{ t("miniCart.shipments") }}</span>
            </div>
            <p
              class="mt-4 text-sm leading-7"
              :style="{ color: 'var(--vt-muted)' }"
            >
              {{ t("miniCart.shipmentsText") }}
            </p>
          </section>
        </aside>
      </div>
    </div>
  </main>
</template>
