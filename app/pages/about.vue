<script setup lang="ts">
import RevealOnScroll from '~/components/ui/RevealOnScroll.vue'

const localePath = useLocalePath()
</script>

<template>
  <main
      class="min-h-screen transition-colors duration-300"
      :style="{
      background:
        'linear-gradient(180deg, color-mix(in srgb, var(--vt-bg) 96%, white 4%) 0%, var(--vt-bg) 100%)',
      color: 'var(--vt-ivory)',
    }"
  >
    <div class="mx-auto max-w-7xl space-y-10 px-4 py-8 md:px-6 lg:px-8">
      <RevealOnScroll>
        <section
            class="relative overflow-hidden rounded-[34px] border px-6 py-10 md:px-8 md:py-14"
            :style="{
            borderColor: 'var(--vt-line)',
            background:
              'linear-gradient(135deg, color-mix(in srgb, var(--vt-surface) 92%, transparent 8%) 0%, color-mix(in srgb, var(--vt-bg) 86%, var(--vt-gold) 14%) 100%)',
            boxShadow: 'var(--vt-shadow-luxury)',
          }"
        >
          <div
              class="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl"
              :style="{ background: 'color-mix(in srgb, var(--vt-gold) 22%, transparent 78%)' }"
          />
          <div
              class="pointer-events-none absolute -bottom-20 -left-12 h-52 w-52 rounded-full blur-3xl"
              :style="{ background: 'color-mix(in srgb, var(--vt-gold) 12%, transparent 88%)' }"
          />

          <div class="relative max-w-3xl">
            <p
                class="text-xs uppercase tracking-[0.24em]"
                :style="{ color: 'var(--vt-gold)' }"
            >
              Vertoni Leather
            </p>

            <h1
                class="mt-3 text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl"
                :style="{ color: 'var(--vt-ivory)' }"
            >
              Մեր մասին
            </h1>

            <p
                class="mt-5 text-sm leading-7 md:text-base"
                :style="{ color: 'var(--vt-muted)' }"
            >
              Vertoni-ն բրենդ է, որի հիմքում որակյալ կաշին, արտահայտիչ դետալը
              և ժամանակակից էլեգանտությունն են։ Մենք ստեղծում ենք աքսեսուարներ,
              որոնք պարզապես օգտագործվող իրեր չեն, այլ ոճի, բնավորության և
              ներկայության շարունակություն։
            </p>
          </div>
        </section>
      </RevealOnScroll>

      <section class="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <RevealOnScroll :delay="60">
          <div
              class="rounded-[32px] border p-6 md:p-8"
              :style="{
              borderColor: 'var(--vt-line)',
              backgroundColor: 'var(--vt-surface)',
              boxShadow: 'var(--vt-shadow-soft)',
            }"
          >
            <p
                class="text-xs uppercase tracking-[0.22em]"
                :style="{ color: 'var(--vt-gold)' }"
            >
              Our philosophy
            </p>

            <h2
                class="mt-3 text-2xl font-semibold md:text-3xl"
                :style="{ color: 'var(--vt-ivory)' }"
            >
              Կատարելություն ամեն դետալում
            </h2>

            <div
                class="mt-5 space-y-4 text-sm leading-7 md:text-base"
                :style="{ color: 'var(--vt-muted)' }"
            >
              <p>
                Մեզ համար աքսեսուարը միայն տեսք չէ։ Այն պետք է փոխանցի
                վստահություն, ճաշակ և ուժեղ ինքնություն։
              </p>

              <p>
                Այդ պատճառով Vertoni-ում ուշադրությունը կենտրոնացած է նյութի
                որակի, ձեռագործ մշակման, համաչափ ձևերի և ժամանակից դուրս մնացող
                aesthetics-ի վրա։
              </p>

              <p>
                Մենք հավատում ենք, որ իսկական luxury-ն աղմկոտ չէ. այն զգացվում է
                հպումից, ավարտից և կերպարի ամբողջականությունից։
              </p>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll :delay="120">
          <div
              class="overflow-hidden rounded-[32px] border"
              :style="{
              borderColor: 'var(--vt-line)',
              backgroundColor: 'var(--vt-surface)',
              boxShadow: 'var(--vt-shadow-soft)',
            }"
          >
            <div
                class="flex min-h-[320px] items-end p-8"
                :style="{
                background:
                  'linear-gradient(180deg, color-mix(in srgb, var(--vt-soft) 80%, transparent 20%) 0%, color-mix(in srgb, var(--vt-bg) 82%, black 18%) 100%)',
              }"
            >
              <div>
                <p
                    class="text-xs uppercase tracking-[0.22em]"
                    :style="{ color: 'var(--vt-gold)' }"
                >
                  Signature identity
                </p>

                <h3
                    class="mt-3 text-2xl font-semibold md:text-3xl"
                    :style="{ color: 'var(--vt-ivory)' }"
                >
                  Leather. Character. Presence.
                </h3>

                <p
                    class="mt-4 max-w-md text-sm leading-7"
                    :style="{ color: 'var(--vt-muted)' }"
                >
                  Ստեղծված է նրանց համար, ովքեր գնահատում են նյութի արժեքը,
                  մաքուր ձևը և արտահայտիչ, բայց զուսպ շքեղությունը։
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      <section class="grid gap-5 md:grid-cols-3">
        <RevealOnScroll :delay="60">
          <div
              class="rounded-[28px] border p-6 transition duration-300 hover:-translate-y-1"
              :style="{
              borderColor: 'var(--vt-line)',
              backgroundColor: 'var(--vt-surface)',
              boxShadow: 'var(--vt-shadow-soft)',
            }"
          >
            <div
                class="mb-4 flex h-12 w-12 items-center justify-center rounded-full text-lg font-semibold"
                :style="{
                backgroundColor: 'color-mix(in srgb, var(--vt-gold) 16%, transparent 84%)',
                color: 'var(--vt-gold)',
              }"
            >
              01
            </div>

            <h3 class="text-lg font-semibold" :style="{ color: 'var(--vt-ivory)' }">
              Պրեմիում նյութեր
            </h3>

            <p class="mt-2 text-sm leading-6" :style="{ color: 'var(--vt-muted)' }">
              Ընտրված կաշի, բարձրակարգ finish և դետալների նկատմամբ խիստ մոտեցում։
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll :delay="120">
          <div
              class="rounded-[28px] border p-6 transition duration-300 hover:-translate-y-1"
              :style="{
              borderColor: 'var(--vt-line)',
              backgroundColor: 'var(--vt-surface)',
              boxShadow: 'var(--vt-shadow-soft)',
            }"
          >
            <div
                class="mb-4 flex h-12 w-12 items-center justify-center rounded-full text-lg font-semibold"
                :style="{
                backgroundColor: 'color-mix(in srgb, var(--vt-gold) 16%, transparent 84%)',
                color: 'var(--vt-gold)',
              }"
            >
              02
            </div>

            <h3 class="text-lg font-semibold" :style="{ color: 'var(--vt-ivory)' }">
              Ձեռագործ մոտեցում
            </h3>

            <p class="mt-2 text-sm leading-6" :style="{ color: 'var(--vt-muted)' }">
              Ամեն իր ստեղծվում է մտածված կառուցվածքով՝ aesthetics-ի և
              կիրառելիության հավասարակշռությամբ։
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll :delay="180">
          <div
              class="rounded-[28px] border p-6 transition duration-300 hover:-translate-y-1"
              :style="{
              borderColor: 'var(--vt-line)',
              backgroundColor: 'var(--vt-surface)',
              boxShadow: 'var(--vt-shadow-soft)',
            }"
          >
            <div
                class="mb-4 flex h-12 w-12 items-center justify-center rounded-full text-lg font-semibold"
                :style="{
                backgroundColor: 'color-mix(in srgb, var(--vt-gold) 16%, transparent 84%)',
                color: 'var(--vt-gold)',
              }"
            >
              03
            </div>

            <h3 class="text-lg font-semibold" :style="{ color: 'var(--vt-ivory)' }">
              Անհատական ոճ
            </h3>

            <p class="mt-2 text-sm leading-6" :style="{ color: 'var(--vt-muted)' }">
              Vertoni-ի յուրաքանչյուր աքսեսուար նախատեսված է կերպարը լրացնելու,
              ոչ թե պարզապես լրացնելու համար։
            </p>
          </div>
        </RevealOnScroll>
      </section>

      <RevealOnScroll>
        <section
            class="rounded-[34px] border p-6 md:p-8"
            :style="{
            borderColor: 'var(--vt-line)',
            backgroundColor: 'var(--vt-surface)',
            boxShadow: 'var(--vt-shadow-soft)',
          }"
        >
          <div class="grid gap-8 lg:grid-cols-2">
            <div>
              <p
                  class="text-xs uppercase tracking-[0.22em]"
                  :style="{ color: 'var(--vt-gold)' }"
              >
                What we create
              </p>

              <h2
                  class="mt-3 text-2xl font-semibold md:text-3xl"
                  :style="{ color: 'var(--vt-ivory)' }"
              >
                Մեր հավաքածուն
              </h2>

              <p
                  class="mt-4 text-sm leading-7 md:text-base"
                  :style="{ color: 'var(--vt-muted)' }"
              >
                Մեր տեսանելի ուղղություններից են պայուսակները, գոտիները, պատյանները
                և այլ leather accessories-ները, որոնք միավորում են գործնականությունն ու
                արտահայտիչ luxury տեսքը։
              </p>
            </div>

            <div class="grid gap-3 sm:grid-cols-2">
              <div
                  class="rounded-[24px] border p-5"
                  :style="{ borderColor: 'var(--vt-line)', backgroundColor: 'var(--vt-bg)' }"
              >
                <h3 class="font-semibold" :style="{ color: 'var(--vt-ivory)' }">Պայուսակներ</h3>
                <p class="mt-2 text-sm leading-6" :style="{ color: 'var(--vt-muted)' }">
                  Կառուցվածքային, արտահայտիչ և երկարատև օգտագործման համար։
                </p>
              </div>

              <div
                  class="rounded-[24px] border p-5"
                  :style="{ borderColor: 'var(--vt-line)', backgroundColor: 'var(--vt-bg)' }"
              >
                <h3 class="font-semibold" :style="{ color: 'var(--vt-ivory)' }">Գոտիներ</h3>
                <p class="mt-2 text-sm leading-6" :style="{ color: 'var(--vt-muted)' }">
                  Տպավորիչ մանրամասներով էլիտար ներկայացում։
                </p>
              </div>

              <div
                  class="rounded-[24px] border p-5"
                  :style="{ borderColor: 'var(--vt-line)', backgroundColor: 'var(--vt-bg)' }"
              >
                <h3 class="font-semibold" :style="{ color: 'var(--vt-ivory)' }">Պատյաններ</h3>
                <p class="mt-2 text-sm leading-6" :style="{ color: 'var(--vt-muted)' }">
                  Նյութի արժեքը և ֆունկցիոնալությունը մեկ լուծման մեջ։
                </p>
              </div>

              <div
                  class="rounded-[24px] border p-5"
                  :style="{ borderColor: 'var(--vt-line)', backgroundColor: 'var(--vt-bg)' }"
              >
                <h3 class="font-semibold" :style="{ color: 'var(--vt-ivory)' }">Անհատական պատվերներ</h3>
                <p class="mt-2 text-sm leading-6" :style="{ color: 'var(--vt-muted)' }">
                  Հատուկ մոտեցում՝ ըստ նյութի, չափի և ցանկալի ոճի։
                </p>
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll :delay="80">
        <section
            class="rounded-[34px] border p-6 text-center md:p-10"
            :style="{
            borderColor: 'var(--vt-line)',
            backgroundColor: 'var(--vt-surface)',
            boxShadow: 'var(--vt-shadow-soft)',
          }"
        >
          <p
              class="text-xs uppercase tracking-[0.24em]"
              :style="{ color: 'var(--vt-gold)' }"
          >
            Vertoni
          </p>

          <h2
              class="mt-3 text-2xl font-semibold md:text-4xl"
              :style="{ color: 'var(--vt-ivory)' }"
          >
            Ընտրեք աքսեսուար, որը խոսում է ձեր փոխարեն
          </h2>

          <p
              class="mx-auto mt-4 max-w-2xl text-sm leading-7 md:text-base"
              :style="{ color: 'var(--vt-muted)' }"
          >
            Եթե գնահատում եք որակը, կառուցվածքը և արտահայտիչ մանրամասները,
            Vertoni-ն ստեղծված է հենց ձեզ համար։
          </p>

          <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
            <NuxtLink
                :to="localePath('/shop')"
                class="inline-flex items-center rounded-full px-6 py-3 text-sm font-medium transition duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
                :style="{
                backgroundColor: 'var(--vt-gold)',
                color: '#111',
                boxShadow: '0 14px 30px rgba(0,0,0,0.12)',
              }"
            >
              Տեսնել խանութը
            </NuxtLink>

            <NuxtLink
                :to="localePath('/contact')"
                class="inline-flex items-center rounded-full border px-6 py-3 text-sm font-medium transition duration-300 hover:-translate-y-0.5"
                :style="{
                borderColor: 'var(--vt-line)',
                color: 'var(--vt-ivory)',
                backgroundColor: 'color-mix(in srgb, var(--vt-bg) 82%, transparent 18%)',
              }"
            >
              Կապ մեզ հետ
            </NuxtLink>
          </div>
        </section>
      </RevealOnScroll>
    </div>
  </main>
</template>