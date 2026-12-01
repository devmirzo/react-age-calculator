<div align="center">

<img src="./public/favicon.png" alt="devmirzo logo" width="72" />

# Age Calculator

**Find your exact age in years, months, weeks and days, plus your zodiac sign and Uzbek animal-year (muchal).**

[![Live Demo](https://img.shields.io/badge/demo-live-384B70?style=for-the-badge)](https://devmirzo-age-calculator.vercel.app)
![React](https://img.shields.io/badge/React-6ea8fe?style=for-the-badge&logo=react&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-384B70?style=for-the-badge&logo=mui&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-1f2937?style=for-the-badge)

![Age Calculator preview](./public/og-image.png)

</div>

> Project 1 of 45 in my **React mini-projects series**, where every project uses a different UI library and ships with a live demo.

## ✨ Features

- **Exact age** in years, months and days, calculated step by step so uneven month lengths and leap years are handled correctly
- **Total lived time** in months, weeks and days
- **Zodiac sign (burj)** and **animal year (muchal)** with illustrations
- **Light and dark mode** toggle
- **Remembers your birth date** (saved in `localStorage`); the age is recalculated against today's date on every visit
- Submit with the **Enter** key, with validation (no future dates)
- **Responsive layout** that works on phones and desktops

## 🛠 Tech stack

| | |
|---|---|
| UI | [React](https://react.dev) + [MUI](https://mui.com) |
| Tooling | [Vite](https://vite.dev) |
| Dates | [Day.js](https://day.js.org) |
| Font | Red Hat Display via [Fontsource](https://fontsource.org) |
| Hosting | [Vercel](https://vercel.com) |

## 🚀 Run locally

```bash
git clone https://github.com/devmirzo/react-age-calculator.git
cd react-age-calculator
npm install
npm run dev
```

Build for production: `npm run build`

## 🗂 Project structure

```
src/
├── components/
│   ├── AgeResult.jsx      # result cards (age, totals, zodiac, muchal)
│   └── Footer.jsx         # author footer
├── config/author.js       # author links, shared across projects
├── utils/
│   ├── calculateAge.js    # pure age logic, no UI
│   ├── zodiac.js          # zodiac sign lookup
│   └── muchal.js          # 12-year animal cycle
├── ThemeModeProvider.jsx  # light/dark mode state
├── theme.js               # brand theme (colors + typography)
└── App.jsx
```

## 📚 What I learned

- Calculating dates **step by step** with Day.js instead of dividing days by 365
- Keeping **logic separate from UI** (`utils/` vs `components/`) so it is easy to read and test
- Controlled forms, lazy `useState` initialisation and safe `localStorage` access with `try/catch`
- Building a custom **MUI theme** and a light/dark mode toggle
- Responsive layouts with `sx` breakpoints and CSS grid

## ⚠️ Known limitations

- Muchal is calculated by **calendar year**. In the lunar calendar the animal changes at Lunar New Year (late January to mid-February), so people born in that window may differ.
- Zodiac boundaries can vary by a day depending on the source.

## 🇺🇿 Qisqacha

Tug'ilgan sana bo'yicha yoshingizni yil, oy, hafta va kunlarda aniq hisoblaydi, shuningdek burj va muchalingizni ko'rsatadi. React, MUI va Day.js bilan yozilgan, yorug' va tungi rejimni qo'llab-quvvatlaydi.

## 👨‍💻 Author

**Humoyun Mirzo (devmirzo)** · Front-end developer · Andijan, Uzbekistan

[Website](https://devmirzo.uz) · [GitHub](https://github.com/devmirzo) · [LinkedIn](https://www.linkedin.com/in/devmirzo) · [Instagram](https://www.instagram.com/devmirzo) · [X](https://x.com/devmirzo)

## 📄 License

[MIT](./LICENSE) © 2026 Humoyun Mirzo
