import m1 from '../image/m1.png';
import m2 from '../image/m2.png';
import m3 from '../image/m3.png';
import m4 from '../image/m4.png';
import m5 from '../image/m5.png';
import m6 from '../image/m6.png';
import m7 from '../image/m7.png';
import m8 from '../image/m8.png';
import m9 from '../image/m9.png';
import m10 from '../image/m10.png';
import m11 from '../image/m11.png';
import m12 from '../image/m12.png';

// Tartib muchal sikli bo'yicha (4-yil = Sichqon).
// DIQQAT: rasm fayllarining raqami sikl tartibidan farq qiladi:
//   m8 = Maymun, m9 = Tovuq, m10 = It, m11 = Qo'y
const ANIMALS = [
  { name: 'Sichqon', title: 'Sichqon', emoji: '🐭', image: m1 },
  { name: 'Sigir', title: 'Sigir', emoji: '🐮', image: m2 },
  { name: "Yo'lbars", title: "Yo'lbars", emoji: '🐯', image: m3 },
  { name: 'Quyon', title: 'Quyon', emoji: '🐰', image: m4 },
  { name: 'Ajdarxo', title: 'Ajdarxo', emoji: '🐉', image: m5 },
  { name: 'Ilon', title: 'Ilon', emoji: '🐍', image: m6 },
  { name: 'Ot', title: 'Ot', emoji: '🐴', image: m7 },
  { name: "Qo'y", title: "Qo'y", emoji: '🐑', image: m11 },
  { name: 'Maymun', title: 'Maymun', emoji: '🐵', image: m8 },
  { name: 'Tovuq', title: 'Tovuq', emoji: '🐔', image: m9 },
  { name: 'It', title: 'It', emoji: '🐶', image: m10 },
  { name: "Cho'chqa", title: "Cho'chqa", emoji: '🐷', image: m12 },
];

export function getMuchal(year) {
  // 4-yil Sichqon yili bo'lgan, sikl 12 yillik.
  // Qo'shimcha +12 manfiy qoldiq chiqib qolmasligi uchun.
  const index = (((year - 4) % 12) + 12) % 12;
  return ANIMALS[index];
}
