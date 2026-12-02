import { useRef, useState } from 'react';
import dayjs from 'dayjs';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';

import SunnyIcon from '@mui/icons-material/Sunny';
import DarkModeIcon from '@mui/icons-material/DarkMode';

import { getZodiac } from './utils/zodiac';
import { getMuchal } from './utils/muchal';
import { calculateAge } from './utils/calculateAge';

import { AgeDetails, AgeSummary } from './components/AgeResult';
import Footer from './components/Footer';

import { useColorMode } from './ThemeModeProvider';

const STORAGE_KEY = 'age-calculator:birthDate';

// Karta burchak radiusi (theme.shape.borderRadius ning ko'paytmasi).
// Rejim tugmasi ham shu qiymatni ishlatadi, shunda burchaklar mos tushadi.
const CARD_RADIUS = 4;

// localStorage ba'zan ishlamasligi mumkin (private rejim, to'lib qolgan xotira),
// shuning uchun hamma joyda try/catch
function loadSavedDate() {
  try {
    return localStorage.getItem(STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

function saveDate(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // saqlab bo'lmasa ham ilova ishlayveradi
  }
}

// Natija saqlanmaydi, faqat sana saqlanadi: yosh har kuni o'zgargani uchun
// sahifa ochilganda har safar bugungi sanaga nisbatan qayta hisoblanadi
function buildResult(birthDate) {
  const age = calculateAge(birthDate);
  if (!age) return null;

  return {
    ...age,
    zodiac: getZodiac(birthDate),
    muchal: getMuchal(dayjs(birthDate).year()),
  };
}

function App() {
  // Sahifa ochilganda saqlangan sanani o'qib, natijani darhol chiqaramiz
  const [initial] = useState(() => {
    const date = loadSavedDate();
    return { date, result: date ? buildResult(date) : null };
  });

  const [birthDate, setBirthDate] = useState(initial.date);
  const [result, setResult] = useState(initial.result);
  const [error, setError] = useState('');
  const summaryRef = useRef(null);

  const { mode, toggleMode } = useColorMode();

  const today = dayjs().format('YYYY-MM-DD');

  // Tugma bosilganda ham, Enter bosilganda ham shu ishlaydi (form submit)
  function handleSubmit(e) {
    e.preventDefault();

    const next = buildResult(birthDate);

    if (!next) {
      setResult(null);
      setError(
        "Iltimos, to'g'ri sana kiriting. Sana kelajakda bo'lmasligi kerak.",
      );
      return;
    }

    setError('');
    setResult(next);
    saveDate(birthDate);

    // Telefonda natija formaning tagida chiqadi: ko'rinadigan joyga o'tkazamiz.
    // (md dan katta ekranda natija yonida turadi, surish kerak emas)
    if (window.matchMedia('(max-width: 899.95px)').matches) {
      requestAnimationFrame(() =>
        summaryRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        }),
      );
    }
  }

  return (
    <Container
      maxWidth="md"
      sx={{ py: { xs: 2, sm: 6 }, px: { xs: 1.5, sm: 3 } }}
    >
      <Card
        sx={{
          position: 'relative',
          borderRadius: CARD_RADIUS,
          boxShadow: 3,
          // Natija chiqmaguncha karta tor (bitta ustun), natija chiqqach ikki ustunga kengayadi.
          // md dan kichik ekranda doim bitta ustun, 600px dan oshmaydi.
          maxWidth: { xs: 600, md: result ? 900 : 600 },
          transition: 'max-width 0.35s ease',
          mx: 'auto',
        }}
      >
        {/* Kartaning o'ng yuqori burchagida turadi, burchagi kartanikiga mos */}
        <Tooltip title={mode === 'dark' ? 'Yorug‘ rejim' : 'Tungi rejim'}>
          <IconButton
            onClick={toggleMode}
            aria-label="Rejimni almashtirish"
            sx={(theme) => {
              const r = `${theme.shape.borderRadius * CARD_RADIUS}px`;
              const dark = theme.palette.mode === 'dark';
              return {
                position: 'absolute',
                top: 0,
                right: 0,
                width: { xs: 44, sm: 52 },
                height: { xs: 44, sm: 52 },
                fontSize: { xs: 20, sm: 22 },
                borderRadius: `0 ${r} 0 ${r}`,
                // BMI calculator dagi tugma bilan bir xil: yorug'da shaffof qora, qorong'ida shaffof oq
                bgcolor: dark
                  ? 'rgba(255, 255, 255, 0.06)'
                  : 'rgba(0, 0, 0, 0.04)',
                borderLeft: 1,
                borderBottom: 1,
                borderColor: 'divider',
                '&:hover': {
                  bgcolor: dark
                    ? 'rgba(255, 255, 255, 0.08)'
                    : 'rgba(0, 0, 0, 0.06)',
                },
              };
            }}
          >
            {mode === 'dark' ? <SunnyIcon /> : <DarkModeIcon />}
          </IconButton>
        </Tooltip>

        <CardContent
          sx={{
            p: { xs: 2.5, sm: 4 },
            '&:last-child': { pb: { xs: 2.5, sm: 4 } },
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            fontWeight={900}
            color="primary"
            gutterBottom
            sx={{
              pr: { xs: 5, sm: 4 },
              fontSize: { xs: '1.75rem', sm: '2.125rem' },
            }}
          >
            Yoshingizni hisoblang
          </Typography>
          <Typography color="text.secondary">
            Tug'ilgan sanangizni kiriting va yoshingizni va muchal, burjingizni
            aniq bilib oling.
          </Typography>

          {/* Telefonda: forma, yosh, jami ko'rsatkichlar ketma-ket (bitta ustun).
              md dan katta ekranda va natija bor bo'lsa: chapda forma va yosh,
              o'ngda jami ko'rsatkichlar, burj va muchal.
              Hisoblash bosilmaguncha o'ng tomon umuman chizilmaydi. */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: result ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)',
              },
              gap: { xs: 3, md: 4 },
              alignItems: 'start',
              mt: 3,
            }}
          >
            <Stack spacing={{ xs: 3, md: 4 }} sx={{ minWidth: 0 }}>
              <Stack
                component="form"
                onSubmit={handleSubmit}
                noValidate
                spacing={{ xs: 2, sm: 3 }}
              >
                <TextField
                  label="Tug'ilgan sana"
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  fullWidth
                  slotProps={{
                    inputLabel: { shrink: true },
                    htmlInput: { max: today },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                >
                  Hisoblash
                </Button>

                {error && <Alert severity="error">{error}</Alert>}
              </Stack>

              {result && (
                <Box ref={summaryRef} sx={{ scrollMarginTop: 16 }}>
                  <AgeSummary result={result} />
                </Box>
              )}
            </Stack>

            {result && <AgeDetails result={result} />}
          </Box>
        </CardContent>
      </Card>
      <Footer />
    </Container>
  );
}

export default App;
