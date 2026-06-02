# Vertoni frontend cPanel deploy

Use one backend only:

```env
NUXT_PUBLIC_SITE_URL=https://verthoni.com
NUXT_PUBLIC_API_BASE=https://backend.verthoni.com/api/v1
```

Build static files:

```bash
npm ci
npm run generate
```

Upload the contents of `.output/public` to `/home/gpemureqjaea/public_html`.

Important: make sure `.htaccess` is uploaded too. If your file manager hides dotfiles, copy `public/HTACCESS_FOR_PUBLIC_HTML.txt` to `/home/gpemureqjaea/public_html/.htaccess` manually.

The `.htaccess` must rewrite deep links like `/shop/bags` to `index.html` without redirecting the browser back to `/`.

Before uploading, verify that generated files do not contain localhost URLs:

```bash
grep -R "localhost:3000\|127.0.0.1:8000" .output/public || true
```

If this prints any generated HTML/payload file, the build was made with wrong environment values. Delete `.output`, set the production env variables above, and build again.
