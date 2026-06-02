# V11 frontend i18n/analytics fix

Fixed:
- Removed invalid `useI18n()` usage from `app/plugins/analytics.client.ts`.
- Analytics locale is now detected safely from route/localStorage/html lang.

After update:

```bash
rm -rf .nuxt .output node_modules
npm ci
npm run dev
```

For production:

```bash
rm -rf .nuxt .output node_modules
npm ci
npm run build
```
