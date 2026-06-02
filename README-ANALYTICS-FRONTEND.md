# Frontend analytics tracking

The public Nuxt app sends first-party analytics to:

- `POST /api/v1/analytics/page-view`
- `POST /api/v1/analytics/event`

Production env must stay:

```env
NUXT_PUBLIC_SITE_URL=https://verthoni.com
NUXT_PUBLIC_API_BASE=https://backend.verthoni.com/api/v1
```

The tracker records anonymous visitor ID in browser localStorage and session ID in sessionStorage.
