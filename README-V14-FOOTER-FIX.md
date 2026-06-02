# V14 Footer fix

The footer was not removed. It is rendered from `app/layouts/default.vue` through `<AppFooter />`.

This version makes the default layout explicit and stable:

- imports `AppHeader`, `AppFooter`, `AppStyleSwitch`, `AppNotifications` directly;
- wraps the site with `flex min-h-screen flex-col`;
- makes `<main>` `flex-1`, so the footer stays after content and does not disappear on shorter pages;
- keeps notifications/style switch in the layout.

Deploy the frontend again after a clean build:

```bash
rm -rf .nuxt .output node_modules
npm ci
npm run build
```

Upload `.output/public/*` to `/home/gpemureqjaea/public_html`.
