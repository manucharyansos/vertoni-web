ԻՆՉ Է ՓՈԽՎԵԼ

1) .env / nuxt.config.ts
API base-ը փոխվել է՝
NUXT_PUBLIC_API_BASE=https://api.verthoni.com/api

Հինը սխալ էր՝ https://verthoni.com/api/v1, որովհետև verthoni.com-ը frontend-ն է։

2) app/composables/useApi.ts
Ավելացվել է պաշտպանված API helper․
- կարդում է հիմնական base URL-ից
- եթե /homepage չկա, փորձում է /home
- եթե /api route-ը չլինի, փորձում է /api/v1 fallback

3) app/components/home/HomeEditorialSections.vue
Հանվել է static fallback editorial section-ը, որ homepage-ում չխառնվի admin-ից եկած section-ների հետ։

ՏԵՂԱԴՐԵԼՈՒ ՁԵՎԸ

Այս zip-ի ֆայլերը copy/paste արա քո frontend project-ի նույն path-երով։ Հետո server-ում աշխատացրու՝

npm run build

Եթե Nuxt-ը PM2-ով է աշխատում՝
pm2 restart all

Եթե shared hosting-ում static generate ես օգտագործում՝
npm run generate

Կարևոր․ server-ի .env-ում պետք է լինի՝
NUXT_PUBLIC_API_BASE=https://api.verthoni.com/api
