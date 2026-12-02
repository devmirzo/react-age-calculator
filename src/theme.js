import { createTheme } from '@mui/material/styles';

const fontFamily = '"Red Hat Display", sans-serif';

// Faqat shu 4 ta rang ishlatiladi (BMI calculator bilan bir xil).
// Qolgan hamma tus (karta, chegara, ikkinchi darajali matn, yengil fonlar)
// shu to'rttasini aralashtirib hosil qilinadi.
const BRAND = {
  primary: '#384B70',
  accent: '#6ea8fe',
  ink: '#1f2937',
  cream: '#fcfaee',
};

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// CSS dagi color-mix(in srgb, a pct%, b) bilan bir xil natija beradi.
// MUI palitrasi color-mix() ni tushunmaydi, shuning uchun HEX qilib hisoblaymiz.
const mix = (a, pct, b) => {
  const t = pct / 100;
  const [ra, ga, ba] = toRgb(BRAND[a]);
  const [rb, gb, bb] = toRgb(BRAND[b]);
  const ch = (x, y) =>
    Math.round(x * t + y * (1 - t))
      .toString(16)
      .padStart(2, '0');
  return `#${ch(ra, rb)}${ch(ga, gb)}${ch(ba, bb)}`;
};

// Yorug' rejimda sahifa va karta foni (BMI calculator dagidek oq).
// Sahifa foni boshqa rang bo'lishi kerak bo'lsa, faqat shu ikki qatorni o'zgartiring.
const PAGE_LIGHT = '#ffffff';
const CARD_LIGHT = '#ffffff';

const palettes = {
  light: {
    mode: 'light',
    primary: { main: BRAND.primary, contrastText: BRAND.cream },
    secondary: { main: BRAND.accent, contrastText: BRAND.ink },
    background: {
      default: PAGE_LIGHT, // sahifa foni
      paper: CARD_LIGHT, // asosiy karta
      inset: mix('primary', 5, 'cream'), // karta ichidagi kartalar (oq ustida krem tusli)
    },
    text: {
      primary: BRAND.ink,
      secondary: mix('ink', 65, 'cream'),
      disabled: mix('ink', 38, 'cream'),
    },
    divider: mix('primary', 18, 'cream'),
    action: {
      hover: mix('primary', 10, 'cream'),
      selected: mix('primary', 18, 'cream'),
    },
  },
  dark: {
    mode: 'dark',
    // To'q fonda #384B70 ko'rinmaydi: asosiy rang o'rniga accent ishlatiladi
    primary: { main: BRAND.accent, contrastText: BRAND.ink },
    secondary: { main: BRAND.accent, contrastText: BRAND.ink },
    background: {
      default: BRAND.ink,
      paper: mix('primary', 20, 'ink'),
      inset: BRAND.ink,
    },
    text: {
      primary: BRAND.cream,
      secondary: mix('cream', 65, 'ink'),
      disabled: mix('cream', 38, 'ink'),
    },
    divider: mix('cream', 16, 'ink'),
    action: {
      hover: mix('accent', 16, 'ink'),
      selected: mix('accent', 26, 'ink'),
    },
  },
};

export default function getTheme(mode = 'light') {
  return createTheme({
    palette: palettes[mode],
    typography: { fontFamily },
    components: {
      // MUI qorong'i rejimda Paper ustiga oq qatlam (elevation overlay) qo'yadi,
      // bu rangni o'zgartirib yuboradi. O'chiramiz, ranglar aynan palitradagidek chiqadi.
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      // Karta chegarasi (BMI calculator dagi Card chegarasi bilan bir xil)
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            border: `1px solid ${theme.palette.divider}`,
          }),
        },
      },
      // Input chegarasi BMI calculator dagi kabi umumiy chegara rangi (divider)
      MuiOutlinedInput: {
        styleOverrides: {
          notchedOutline: ({ theme }) => ({
            borderColor: theme.palette.divider,
          }),
        },
      },
    },
  });
}
