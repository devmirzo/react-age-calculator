import { Box, Paper, Typography } from '@mui/material';

// 9876543 → 9 876 543 (o'qishga qulay)
const fmt = (n) => n.toLocaleString('ru-RU');

function StatCard({ value, label }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 1.5, sm: 2 },
        textAlign: 'center',
        borderRadius: 3,
        bgcolor: 'background.inset', // karta ichidagi kartalar
        minWidth: 0, // grid ichida uzun son kartadan chiqib ketmasin
      }}
    >
      <Typography
        variant="h4"
        fontWeight={900}
        color="primary"
        sx={{
          fontSize: { xs: '1.6rem', sm: '2.125rem' },
          lineHeight: 1.2,
          overflowWrap: 'anywhere',
        }}
      >
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Paper>
  );
}

// icon – emoji (matn) uchun, image – rasm manzili uchun
function InfoCard({ icon, image, imageAlt, title, value }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 1.5, sm: 2 },
        borderRadius: 3,
        bgcolor: 'background.inset', // karta ichidagi kartalar
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 1,
      }}
    >
      {image ? (
        <Box
          component="img"
          src={image}
          alt={imageAlt || title}
          sx={(theme) => ({
            width: '100%',
            maxWidth: 170,
            aspectRatio: '1 / 1',
            objectFit: 'contain',
            // To'q rejimda #384B70 chiziqlar ko'rinmaydi: rangni ochroq tusga
            // o'giramiz, oq fon esa 'screen' bilan kartaning fonida yo'qoladi
            ...(theme.palette.mode === 'dark' && {
              filter: 'invert(1) hue-rotate(180deg)',
              mixBlendMode: 'screen',
            }),
          })}
        />
      ) : (
        <Typography variant="h3" component="span">
          {icon}
        </Typography>
      )}
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>
        <Typography
          variant="h6"
          fontWeight={700}
          sx={{ fontSize: { xs: '1rem', sm: '1.25rem' }, lineHeight: 1.3 }}
        >
          {value}
        </Typography>
      </Box>
    </Paper>
  );
}

// Chap ustun: forma tagida turadigan yosh (yil, oy, kun)
export function AgeSummary({ result }) {
  if (!result) return null;

  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Sizning yoshingiz
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: { xs: 1, sm: 2 },
        }}
      >
        <StatCard value={result.years} label="yil" />
        <StatCard value={result.months} label="oy" />
        <StatCard value={result.days} label="kun" />
      </Box>
    </Box>
  );
}

// O'ng ustun: jami ko'rsatkichlar, burj va muchal
export function AgeDetails({ result }) {
  if (!result) return null;

  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Jami yashagan vaqtingiz
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: { xs: 1, sm: 2 },
        }}
      >
        <StatCard value={fmt(result.totalMonths)} label="oy (jami)" />
        <StatCard value={fmt(result.totalWeeks)} label="hafta (jami)" />
        <StatCard value={fmt(result.totalDays)} label="kun (jami)" />
        <StatCard value={fmt(result.totalHours)} label="soat (jami)" />
      </Box>

      {/* Burj va muchal: ikki ustun, karta ichida rasm tepada */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: { xs: 1, sm: 2 },
          mt: { xs: 1, sm: 2 },
        }}
      >
        <InfoCard
          image={result.zodiac.image}
          imageAlt={result.zodiac.name}
          title="Burjingiz"
          value={result.zodiac.name}
        />
        <InfoCard
          image={result.muchal.image}
          imageAlt={result.muchal.name}
          icon={result.muchal.emoji}
          title="Muchalingiz"
          value={result.muchal.name}
        />
      </Box>
    </Box>
  );
}
