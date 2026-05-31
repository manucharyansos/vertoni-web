<script setup lang="ts">
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-vue-next";
import { useNotificationsStore, type NotificationType } from "~/stores/notifications";

const notifications = useNotificationsStore();

const iconByType: Record<NotificationType, any> = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

const toneByType: Record<NotificationType, string> = {
  success: "border-emerald-400/70 bg-[#102016] text-white",
  error: "border-red-400/70 bg-[#241111] text-white",
  warning: "border-amber-400/70 bg-[#241c0f] text-white",
  info: "border-sky-400/70 bg-[#0f1d24] text-white",
};

const iconToneByType: Record<NotificationType, string> = {
  success: "text-emerald-300",
  error: "text-red-300",
  warning: "text-amber-300",
  info: "text-sky-300",
};
</script>

<template>
  <Teleport to="body">
    <div
      v-if="notifications.items.length"
      class="fixed right-3 top-3 z-[9999] flex w-[calc(100vw-1.5rem)] max-w-[420px] flex-col gap-3 sm:right-5 sm:top-5 sm:w-[420px]"
      aria-live="polite"
      aria-atomic="true"
    >
      <TransitionGroup
        enter-active-class="transition duration-250 ease-out"
        enter-from-class="translate-y-2 opacity-0"
        enter-to-class="translate-y-0 opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="translate-y-0 opacity-100"
        leave-to-class="translate-y-2 opacity-0"
      >
        <div
          v-for="item in notifications.items"
          :key="item.id"
          class="overflow-hidden rounded-2xl border p-4 shadow-[0_22px_60px_rgba(0,0,0,0.38)] ring-1 ring-white/10 backdrop-blur-xl"
          :class="toneByType[item.type]"
        >
          <div class="flex gap-3">
            <component :is="iconByType[item.type]" class="mt-0.5 h-5 w-5 shrink-0" :class="iconToneByType[item.type]" />
            <div class="min-w-0 flex-1">
              <div class="text-sm font-semibold leading-5 text-white">{{ item.title }}</div>
              <p v-if="item.message" class="mt-1 text-sm leading-6 text-white/82">
                {{ item.message }}
              </p>
            </div>
            <button
              type="button"
              class="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/15 hover:text-white"
              aria-label="Close notification"
              @click="notifications.remove(item.id)"
            >
              <X class="h-4 w-4" />
            </button>
          </div>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>
