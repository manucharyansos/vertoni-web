# V15 final frontend fixes

Fixed:
- Header visibility: header now keeps a solid premium background on every route, so it no longer disappears on light sections/images.
- Footer stability: footer is rendered from `app/layouts/default.vue` with explicit imports.
- Layout warning: removed the unused duplicate `app/components/layout/default.vue` and fixed Nuxt layout usage.
- Fixed wrong `AppStyleSwitch` import path.
- Local/production API is controlled by `.env`:
  - Local: `NUXT_PUBLIC_SITE_URL=http://localhost:3000`, `NUXT_PUBLIC_API_BASE=http://localhost:8000/api/v1`
  - Production: `NUXT_PUBLIC_SITE_URL=https://verthoni.com`, `NUXT_PUBLIC_API_BASE=https://backend.verthoni.com/api/v1`

Local run:
```bash
npm ci
npm run dev
```

Production build:
```bash
rm -rf .nuxt .output node_modules
npm ci
npm run build
```
Upload `.output/public/*` to `/home/gpemureqjaea/public_html`.
