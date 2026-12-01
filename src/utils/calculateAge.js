import dayjs from 'dayjs';

export function calculateAge(birthDateString) {
  const birth = dayjs(birthDateString).startOf('day');
  const now = dayjs().startOf('day');

  // Sana yaroqsiz yoki kelajakda bo'lsa, hisoblamaymiz
  if (!birth.isValid() || birth.isAfter(now)) {
    return null;
  }

  // To'liq yillar
  const years = now.diff(birth, 'year');

  // Yillarni "ishlatamiz", qolgan to'liq oylar
  const afterYears = birth.add(years, 'year');
  const months = now.diff(afterYears, 'month');

  // Oylarni ham "ishlatamiz", qolgan kunlar
  const afterMonths = afterYears.add(months, 'month');
  const days = now.diff(afterMonths, 'day');

  // Jami ko'rsatkichlar (tug'ilgandan beri)
  const totalMonths = now.diff(birth, 'month');
  const totalDays = now.diff(birth, 'day');
  const totalWeeks = Math.floor(totalDays / 7);
  const totalHours = totalDays * 24;

  return {
    years,
    months,
    days,
    totalMonths,
    totalWeeks,
    totalDays,
    totalHours,
  };
}
