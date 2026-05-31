<script setup lang="ts">
const { t } = useI18n();

defineProps<{
  search: string;
  sort: string;
  size: string;
  color: string;
  availableSizes: string[];
  availableColors: string[];
  resultCount: number;
}>();

const emit = defineEmits<{
  "update:search": [value: string];
  "update:sort": [value: string];
  "update:size": [value: string];
  "update:color": [value: string];
  reset: [];
}>();
</script>

<template>
  <aside class="luxury-panel rounded-[28px] p-6">
    <div class="flex items-end justify-between gap-4">
      <div>
        <p class="section-eyebrow">{{ t("filters.eyebrow") }}</p>
        <h3 class="mt-3 text-2xl text-[var(--vt-ivory)]">{{ t("filters.title") }}</h3>
      </div>
      <div
        class="text-[11px] uppercase tracking-[0.22em] text-[var(--vt-muted)]"
      >
        {{ resultCount }} {{ t("common.results") }}
      </div>
    </div>

    <div class="mt-6 space-y-6">
      <div>
        <label
          class="mb-2 block text-[11px] uppercase tracking-[0.24em] text-[var(--vt-muted)]"
          >{{ t("common.search") }}</label
        >
        <input
          :value="search"
          type="search"
          :placeholder="t('common.productOrSku')"
          class="w-full rounded-2xl border bg-transparent px-4 py-3 text-sm text-[var(--vt-ivory)] outline-none"
          :style="{ borderColor: 'var(--vt-line)' }"
          @input="
            emit('update:search', ($event.target as HTMLInputElement).value)
          "
        />
      </div>

      <div>
        <label
          class="mb-2 block text-[11px] uppercase tracking-[0.24em] text-[var(--vt-muted)]"
          >{{ t("filters.sortBy") }}</label
        >
        <select
          :value="sort"
          class="w-full rounded-2xl border bg-transparent px-4 py-3 text-sm text-[var(--vt-ivory)] outline-none"
          :style="{ borderColor: 'var(--vt-line)' }"
          @change="
            emit('update:sort', ($event.target as HTMLSelectElement).value)
          "
        >
          <option value="featured">{{ t("filters.featuredFirst") }}</option>
          <option value="price_asc">{{ t("filters.priceAsc") }}</option>
          <option value="price_desc">{{ t("filters.priceDesc") }}</option>
          <option value="name_asc">{{ t("filters.nameAsc") }}</option>
        </select>
      </div>

      <div>
        <label
          class="mb-3 block text-[11px] uppercase tracking-[0.24em] text-[var(--vt-muted)]"
          >{{ t("common.size") }}</label
        >
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            class="rounded-full border px-3 py-2 text-[11px] uppercase tracking-[0.2em]"
            :style="
              !size
                ? { borderColor: 'var(--vt-gold)', color: 'var(--vt-ivory)' }
                : {
                    borderColor: 'var(--vt-line)',
                    color: 'var(--vt-text-soft)',
                  }
            "
            @click="emit('update:size', '')"
          >
            {{ t("common.all") }}
          </button>
          <button
            v-for="item in availableSizes"
            :key="item"
            type="button"
            class="rounded-full border px-3 py-2 text-[11px] uppercase tracking-[0.2em]"
            :style="
              size === item
                ? { borderColor: 'var(--vt-gold)', color: 'var(--vt-ivory)' }
                : {
                    borderColor: 'var(--vt-line)',
                    color: 'var(--vt-text-soft)',
                  }
            "
            @click="emit('update:size', item)"
          >
            {{ item }}
          </button>
        </div>
      </div>

      <div>
        <label
          class="mb-3 block text-[11px] uppercase tracking-[0.24em] text-[var(--vt-muted)]"
          >{{ t("common.color") }}</label
        >
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            class="rounded-full border px-3 py-2 text-[11px] uppercase tracking-[0.2em]"
            :style="
              !color
                ? { borderColor: 'var(--vt-gold)', color: 'var(--vt-ivory)' }
                : {
                    borderColor: 'var(--vt-line)',
                    color: 'var(--vt-text-soft)',
                  }
            "
            @click="emit('update:color', '')"
          >
            {{ t("common.all") }}
          </button>
          <button
            v-for="item in availableColors"
            :key="item"
            type="button"
            class="rounded-full border px-3 py-2 text-[11px] uppercase tracking-[0.2em]"
            :style="
              color === item
                ? { borderColor: 'var(--vt-gold)', color: 'var(--vt-ivory)' }
                : {
                    borderColor: 'var(--vt-line)',
                    color: 'var(--vt-text-soft)',
                  }
            "
            @click="emit('update:color', item)"
          >
            {{ item }}
          </button>
        </div>
      </div>

      <button
        type="button"
        class="w-full rounded-full border px-5 py-3 text-[11px] uppercase tracking-[0.26em] text-[var(--vt-ivory)]"
        :style="{
          borderColor: 'var(--vt-line-strong)',
          backgroundColor: 'rgba(255,255,255,0.02)',
        }"
        @click="emit('reset')"
      >
        {{ t("common.resetFilters") }}
      </button>
    </div>
  </aside>
</template>
