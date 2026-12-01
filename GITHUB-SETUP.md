# GitHub va Vercel sozlamalari: Age-calculator

Bu ro'yxat har bir keyingi loyiha uchun ham shablon bo'ladi (faqat nomlar o'zgaradi).

## 1. GitHub repo

| Maydon | Qiymat |
|---|---|
| Repo nomi | `react-age-calculator` |
| Visibility | Public |
| Description | `Age calculator with zodiac sign and Uzbek muchal, light/dark mode and saved birth date. Built with React, Vite and MUI.` |
| Website | `https://devmirzo-age-calculator.vercel.app` (deploy'dan keyin) |
| Topics | `react` `javascript` `vite` `frontend` `mui` `material-ui` `age-calculator` `zodiac` `dayjs` `dark-mode` |

**Social preview rasmi:** Settings → General → **Social preview** → `public/og-image.png` ni yuklang. Shunda GitHub havolasi ulashilganda ham brend rasmi chiqadi.

## 2. Birinchi yuklash (terminal)

```bash
git init
git add .
git commit -m "feat: age calculator with zodiac and muchal"
git branch -M main
git remote add origin https://github.com/devmirzo/react-age-calculator.git
git push -u origin main
```

Eslatma: `git config user.email` GitHub akkauntingizdagi email bilan bir xil bo'lsin, aks holda commit'lar faollik jadvalida (yashil kataklar) ko'rinmaydi.

## 3. README uchun skrinshot

`docs/screenshot.png` yarating: brauzerda ilovani ochib, natija chiqqan holatda skrinshot oling (yoki qisqa GIF). Keyin `README.md` dagi birinchi rasmni (`./public/og-image.png`) shu skrinshot bilan almashtirishingiz mumkin. Hozircha og:image rasmi turibdi, u ham yaxshi ko'rinadi.

## 4. Vercel

1. vercel.com → **Add New → Project** → `react-age-calculator` repo'sini tanlang
2. **Project Name:** `devmirzo-age-calculator`
3. Framework: Vite (o'zi aniqlaydi), boshqa sozlamalar o'zgarishsiz
4. **Environment Variables:** `VITE_SITE_URL` = `https://devmirzo-age-calculator.vercel.app`
5. Deploy

Havola boshqacha chiqsa (nom band bo'lsa), `.env` va Vercel'dagi `VITE_SITE_URL` ni haqiqiy havolaga moslang, aks holda og:image to'liq manzili noto'g'ri bo'ladi.

## 5. Deploy'dan keyin tekshirish

- Sahifa manbasida (`Ctrl+U`) `og:image` to'liq `https://...` havola ekanini ko'ring
- Havolani Telegram'ga yuboring: rasm va sarlavha chiqishi kerak (Telegram keshlaydi, o'zgarsa yangi havola bilan sinang)
- LinkedIn: **Post Inspector** orqali tekshiring va keshni yangilang
- Rasm ochilmasa: `https://.../og-image.png` ni brauzerda to'g'ridan-to'g'ri oching

## 6. Profil

- Repo'ni profilingizda **Pin** qiling (6 tagacha, eng yaxshilarini)
- **My-portfolio** ro'yxatiga jonli demo va repo havolasini qo'shing
- LinkedIn/Threads/X'da qisqa post: nima qildingiz, nima o'rgandingiz, demo havola

## 7. Tekshirib qo'ying

- `src/config/author.js` dagi havolalar to'g'rimi (ayniqsa LinkedIn manzili: `linkedin.com/in/devmirzo`)
- Agar Telegram, YouTube yoki Threads havolalarini ham qo'shmoqchi bo'lsangiz, `AUTHOR.links` ro'yxatiga qo'shing va `Footer.jsx` dagi `ICONS` ga mos ikonka kiriting
