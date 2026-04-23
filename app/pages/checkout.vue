<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const { t } = useI18n()
const cart = useCartStore()
const { syncCart } = useCartSync()
const localePath = useLocalePath()

onMounted(() => {
  cart.init()
  syncCart()
})

const formatPrice = (price: number | string | null | undefined) => {
  if (price === null || price === undefined || price === '') return ''
  return `${price} ֏`
}
</script>

<template>
  <main
    class="min-h-screen"
    :style="{ backgroundColor: 'var(--vt-bg)', color: 'var(--vt-ivory)' }"
  >
    <div class="mx-auto max-w-7xl px-4 py-[110px] md:px-6 lg:px-8">
      <div class="mb-8">
        <p class="text-sm uppercase tracking-[0.18em]" :style="{ color: 'var(--vt-muted)' }">
          {{ t('cartPage.eyebrow') }}
        </p>
        <h1 class="mt-2 text-3xl font-semibold md:text-4xl">
          {{ t('cartPage.title') }}
        </h1>
      </div>

      <div
        v-if="cart.isEmpty"
        class="rounded-[32px] border p-10 text-center"
        :style="{
          backgroundColor: 'var(--vt-surface)',
          borderColor: 'var(--vt-line)',
          boxShadow: 'var(--vt-shadow-soft)',
        }"
      >
        <p class="text-lg" :style="{ color: 'var(--vt-muted)' }">
          {{ t('cartPage.empty') }}
        </p>

        <NuxtLink
          :to="localePath('/shop')"
          class="mt-6 inline-flex rounded-full px-6 py-3 text-sm font-semibold transition hover:scale-105"
          :style="{
            backgroundColor: 'var(--vt-gold)',
            color: '#111',
          }"
        >
          {{ t('cartPage.continueShopping') }}
        </NuxtLink>
      </div>

      <div v-else class="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section class="space-y-4">
          <div
            v-for="item in cart.items"
            :key="`${item.product_id}-${item.variant_id ?? 'base'}`"
            class="rounded-[28px] border p-4 md:p-5"
            :style="{
              backgroundColor: 'var(--vt-surface)',
              borderColor: 'var(--vt-line)',
              boxShadow: 'var(--vt-shadow-soft)',
            }"
          >
            <div class="flex flex-col gap-4 sm:flex-row">
              <NuxtLink
                :to="localePath(`/products/${item.slug}`)"
                class="block h-28 w-full shrink-0 overflow-hidden rounded-[22px] sm:w-28"
                :style="{ backgroundColor: 'var(--vt-soft)' }"
              >
                <img
                  v-if="item.image"
                  :src="item.image"
                  :alt="item.name"
                  class="h-full w-full object-cover"
                />
              </NuxtLink>

              <div class="min-w-0 flex-1">
                <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <NuxtLink
                      :to="localePath(`/products/${item.slug}`)"
                      class="text-lg font-semibold transition hover:opacity-80"
                      :style="{ color: 'var(--vt-ivory)' }"
                    >
                      {{ item.name }}
                    </NuxtLink>

                    <div
                      v-if="item.size || item.color"
                      class="mt-2 flex flex-wrap gap-2"
                    >
                      <span
                        v-if="item.size"
                        class="rounded-full border px-3 py-1 text-xs"
                        :style="{
                          borderColor: 'var(--vt-line)',
                          color: 'var(--vt-muted)',
                        }"
                      >
                        {{ t('cartPage.size') }}: {{ item.size }}
                      </span>

                      <span
                        v-if="item.color"
                        class="rounded-full border px-3 py-1 text-xs"
                        :style="{
                          borderColor: 'var(--vt-line)',
                          color: 'var(--vt-muted)',
                        }"
                      >
                        {{ t('cartPage.color') }}: {{ item.color }}
                      </span>
                    </div>

                    <p class="mt-3 text-lg font-bold">
                      {{ formatPrice(item.price) }}
                    </p>
                  </div>

                  <button
                    type="button"
                    class="self-start rounded-full border px-4 py-2 text-sm transition hover:scale-105"
                    :style="{
                      borderColor: 'var(--vt-line)',
                      color: 'var(--vt-muted)',
                    }"
                    @click="cart.removeItem(item.product_id, item.variant_id)"
                  >
                    {{ t('cartPage.remove') }}
                  </button>
                </div>

                <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <p class="text-sm" :style="{ color: 'var(--vt-muted)' }">
                    {{ t('cartPage.stock') }}: {{ item.stock }}
                  </p>

                  <div
                    class="inline-flex items-center rounded-full border px-2 py-2"
                    :style="{
                      borderColor: 'var(--vt-line)',
                      backgroundColor: 'var(--vt-bg)',
                    }"
                  >
                    <button
                      type="button"
                      class="flex h-10 w-10 items-center justify-center rounded-full text-lg transition hover:scale-105"
                      :style="{ color: 'var(--vt-ivory)' }"
                      @click="cart.decrease(item.product_id, item.variant_id)"
                    >
                      -
                    </button>

                    <span class="min-w-[42px] text-center text-base font-semibold">
                      {{ item.quantity }}
                    </span>

                    <button
                      type="button"
                      class="flex h-10 w-10 items-center justify-center rounded-full text-lg transition hover:scale-105"
                      :style="{ color: 'var(--vt-ivory)' }"
                      @click="cart.increase(item.product_id, item.variant_id)"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside
          class="h-fit rounded-[32px] border p-6"
          :style="{
            backgroundColor: 'var(--vt-surface)',
            borderColor: 'var(--vt-line)',
            boxShadow: 'var(--vt-shadow-soft)',
          }"
        >
          <h2 class="text-xl font-semibold">{{ t('cartPage.summary') }}</h2>

          <div class="mt-6 space-y-4">
            <div class="flex items-center justify-between">
              <span :style="{ color: 'var(--vt-muted)' }">{{ t('cartPage.itemsCount') }}</span>
              <span class="font-medium">{{ cart.count }}</span>
            </div>

            <div class="flex items-center justify-between">
              <span :style="{ color: 'var(--vt-muted)' }">{{ t('cartPage.subtotal') }}</span>
              <span class="font-medium">{{ formatPrice(cart.subtotal) }}</span>
            </div>

            <div
              class="flex items-center justify-between border-t pt-4 text-lg font-semibold"
              :style="{ borderColor: 'var(--vt-line)' }"
            >
              <span>{{ t('cartPage.total') }}</span>
              <span>{{ formatPrice(cart.subtotal) }}</span>
            </div>
          </div>

          <div class="mt-6 space-y-3">
            <NuxtLink
              :to="localePath('/checkout')"
              class="flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:scale-[1.02]"
              :style="{
                backgroundColor: 'var(--vt-gold)',
                color: '#111',
              }"
            >
              {{ t('cartPage.checkout') }}
            </NuxtLink>

            <NuxtLink
              :to="localePath('/shop')"
              class="flex w-full items-center justify-center rounded-full border px-6 py-3 text-sm font-semibold transition hover:scale-[1.02]"
              :style="{
                borderColor: 'var(--vt-line)',
                color: 'var(--vt-ivory)',
              }"
            >
              {{ t('cartPage.continueShopping') }}
            </NuxtLink>
          </div>
        </aside>
      </div>
    </div>
  </main>
</template>
