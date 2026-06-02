# Local setup with .env

Use one backend URL consistently. For local development use `localhost`, not `127.0.0.1`, so browser origin and CORS rules stay aligned.

Frontend `.env`:

```env
NUXT_PUBLIC_SITE_URL=http://localhost:3000
NUXT_PUBLIC_API_BASE=http://localhost:8000/api/v1
NUXT_PUBLIC_ANALYTICS_ENABLED=true
```

Backend `.env` important local values:

```env
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000
ASSET_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
SESSION_DRIVER=file
SESSION_DOMAIN=
SESSION_SECURE_COOKIE=false
SESSION_SAME_SITE=lax
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
CORS_SUPPORTS_CREDENTIALS=false
CACHE_STORE=file
QUEUE_CONNECTION=sync
```

Run backend first, then frontend.
