import type { Config } from "tailwindcss";

export default {
  theme: {
    extend: {
      colors: {
        vertoni: {
          bg: "#0F0F10",
          surface: "#18181B",
          surfaceSoft: "#232326",
          ivory: "#F5F1EA",
          gold: "#B08A57",
          goldSoft: "#C6A06B",
          brown: "#5A3B27",
          line: "rgba(245, 241, 234, 0.12)",
          muted: "#A1A1AA",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.15)",
        luxury: "0 12px 40px rgba(0,0,0,0.28)",
      },
      fontFamily: {
        serif: ["Georgia", "serif"],
      },
    },
  },
} satisfies Config;
