# Frontend-ում արված փոփոխություններ

- Ավելացվել է global SEO/social sharing setup՝ canonical, Open Graph, Twitter meta, site title/description։
- Ստեղծվել է `public/og-image.jpg`, որպեսզի կայքի link-ը կիսվելիս ունենա ճիշտ նկար և նկարագրություն։
- Ավելացվել է `public/robots.txt`։
- Ավելացվել է notification store և `AppNotifications` կոմպոնենտ։
- Notifications ավելացվել են checkout, contact, custom order, newsletter, cart, wishlist, product և cart sync flow-երում։
- Checkout submit logic-ը շտկվել է․ պատվերը ուղարկվում է API, ունի validation, loading state, success/error feedback։
- Product detail էջում ավելացվել է dynamic SEO։
- API base URL example-ները կարգավորվել են local/production տարբերակներով։
- `.gitignore`-ը խստացվել է, որպեսզի իրական `.env`-երը Git չմտնեն, բայց example ֆայլերը մնան։
- `npm run build`-ը անցել է հաջող։

Մնացածը սերվերում պետք է ստուգել իրական API/DB կապով։
