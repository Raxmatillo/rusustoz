# RUSUSTOZ.UZ — Frontend demo

Premium, responsive pedagogik ta'lim platformasi frontend prototipi.

## Ishga tushirish

1. Node.js 20 yoki undan yangiroq versiyasini o‘rnating.
2. Terminalda loyiha papkasiga kiring.
3. Quyidagilarni bajaring:

```bash
npm install
npm run dev
```

Terminal ko‘rsatgan manzilni brauzerda oching (odatda http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

Build fayllari `dist/` papkasida hosil bo‘ladi.

## Netlify

- GitHub repository'ga yuklang.
- Netlify'da repository'ni ulang.
- Build command: `npm run build`
- Publish directory: `dist`

`netlify.toml` SPA fallback sozlamasini o‘z ichiga oladi.

## Hozir ishlaydigan imkoniyatlar

- Responsive bosh sahifa va ichki bo‘limlar
- Light / Dark rejim (tanlov localStorage'da saqlanadi)
- O‘zbek / rus interfeysini almashtirish
- Fanlar katalogi va sahifalar
- Namunaviy test: javob tanlash, keyingi/oldingi savol, natija va izoh
- Elektron kutubxona demo katalogi, qidiruv va saqlash
- Video darslar demo ro‘yxati
- Demo shaxsiy kabinet va menyular
- Mobil navigatsiya

## Muhim

Bu — backend ulanmagan frontend demo. Login, foydalanuvchi profili, testlar tarixi, materiallarni serverdan yuklash, sertifikatlar, admin paneli, to‘lovlar va real video fayllar hozircha ishlamaydi. Testlar faqat namoyish uchun yozilgan namunaviy savollardir; rasmiy attestatsiya savollari emas.

Keyingi bosqichda autentifikatsiya, ma'lumotlar bazasi va API Supabase orqali ulanishi mumkin.
