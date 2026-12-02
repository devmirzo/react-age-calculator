import { useState } from 'react';
import dayjs from 'dayjs';
import {
  Alert,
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

import AgeResult from './components/AgeResult';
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
  }

  return (
    <Container
      maxWidth="sm"
      sx={{ py: { xs: 2, sm: 6 }, px: { xs: 1.5, sm: 3 } }}
    >
      <Card
        sx={{ position: 'relative', borderRadius: CARD_RADIUS, boxShadow: 3 }}
      >
        {/* Kartaning o'ng yuqori burchagida turadi, burchagi kartanikiga mos */}
        <Tooltip title={mode === 'dark' ? 'Yorug‘ rejim' : 'Tungi rejim'}>
          <IconButton
            onClick={toggleMode}
            aria-label="Rejimni almashtirish"
            sx={(theme) => {
              const r = `${theme.shape.borderRadius * CARD_RADIUS}px`;
              return {
                position: 'absolute',
                top: 0,
                right: 0,
                width: { xs: 44, sm: 52 },
                height: { xs: 44, sm: 52 },
                fontSize: { xs: 20, sm: 22 },
                borderRadius: `0 ${r} 0 ${r}`,
                bgcolor: 'action.hover',
                borderLeft: 1,
                borderBottom: 1,
                borderColor: 'divider',
                '&:hover': { bgcolor: 'action.selected' },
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

          <Stack
            component="form"
            onSubmit={handleSubmit}
            noValidate
            spacing={{ xs: 2, sm: 3 }}
            sx={{ mt: 3 }}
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

            <Button type="submit" variant="contained" size="large" fullWidth>
              Hisoblash
            </Button>

            {error && <Alert severity="error">{error}</Alert>}
          </Stack>

          {result && <AgeResult result={result} />}
        </CardContent>
      </Card>
      <Footer />
    </Container>
  );
}

export default App;
