import { defineStore } from "pinia";

export type NotificationType = "success" | "error" | "warning" | "info";

export type AppNotification = {
  id: number;
  type: NotificationType;
  title: string;
  message?: string;
  timeout?: number;
};

let notificationId = 0;

export const useNotificationsStore = defineStore("notifications", {
  state: () => ({
    items: [] as AppNotification[],
  }),

  actions: {
    push(payload: Omit<AppNotification, "id">) {
      const id = ++notificationId;
      const item: AppNotification = {
        id,
        timeout: 4200,
        ...payload,
      };

      this.items.unshift(item);

      if (item.timeout && item.timeout > 0 && import.meta.client) {
        window.setTimeout(() => this.remove(id), item.timeout);
      }

      return id;
    },

    success(title: string, message?: string, timeout?: number) {
      return this.push({ type: "success", title, message, timeout });
    },

    error(title: string, message?: string, timeout?: number) {
      return this.push({ type: "error", title, message, timeout });
    },

    warning(title: string, message?: string, timeout?: number) {
      return this.push({ type: "warning", title, message, timeout });
    },

    info(title: string, message?: string, timeout?: number) {
      return this.push({ type: "info", title, message, timeout });
    },

    remove(id: number) {
      this.items = this.items.filter((item) => item.id !== id);
    },

    clear() {
      this.items = [];
    },
  },
});
