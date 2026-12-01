import { createTheme } from '@mui/material/styles';

const fontFamily = '"Red Hat Display", sans-serif';

const palettes = {
  light: {
    mode: 'light',
    primary: { main: '#384B70' },
    secondary: { main: '#6ea8fe' },
    background: { default: '#fcfaee', paper: '#ffffff' },
    text: { primary: '#1f2937' },
  },
  // To'q fonda #384B70 ko'rinmay qoladi, shuning uchun primary ning
  // ochroq tusi olingan. secondary o'zgarmadi.
  dark: {
    mode: 'dark',
    primary: { main: '#8fa8d8' },
    secondary: { main: '#6ea8fe' },
    background: { default: '#0f1520', paper: '#172033' },
    text: { primary: '#e5e7eb', secondary: '#9ca3af' },
  },
};

export default function getTheme(mode = 'light') {
  return createTheme({
    palette: palettes[mode],
    typography: { fontFamily },
  });
}
