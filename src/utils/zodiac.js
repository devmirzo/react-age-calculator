import dayjs from 'dayjs';

import img1 from '../image/1.png';
import img2 from '../image/2.png';
import img3 from '../image/3.png';
import img4 from '../image/4.png';
import img5 from '../image/5.png';
import img6 from '../image/6.png';
import img7 from '../image/7.png';
import img8 from '../image/8.png';
import img9 from '../image/9.png';
import img10 from '../image/10.png';
import img11 from '../image/11.png';
import img12 from '../image/12.png';

// Har bir burj bir marta ta'riflanadi, rasm raqami fayl nomiga mos:
// 1 Hamal, 2 Savr, 3 Javzo, 4 Saraton, 5 Asad, 6 Sunbula,
// 7 Mezon, 8 Aqrab, 9 Qavs, 10 Jaddiy, 11 Dalv, 12 Hut
const ZODIAC = {
  hamal: {
    name: "Hamal (Qo'y)",
    title: 'Hamal',
    symbol: '♈',
    dates: '21 March – 19 April',
    image: img1,
  },
  savr: {
    name: 'Savr (Buzoq)',
    title: 'Savr',
    symbol: '♉',
    dates: '20 April – 20 May',
    image: img2,
  },
  javzo: {
    name: 'Javzo (Egizaklar)',
    title: 'Javzo',
    symbol: '♊',
    dates: '21 May – 20 June',
    image: img3,
  },
  saraton: {
    name: 'Saraton',
    title: 'Saraton',
    symbol: '♋',
    dates: '21 June – 22 July',
    image: img4,
  },
  asad: {
    name: 'Asad (Sher)',
    title: 'Asad',
    symbol: '♌',
    dates: '23 July – 22 August',
    image: img5,
  },
  sunbula: {
    name: 'Sunbula (Parizod)',
    title: 'Sunbula',
    symbol: '♍',
    dates: '23 August – 22 September',
    image: img6,
  },
  mezon: {
    name: 'Mezon (Tarozi)',
    title: 'Mezon',
    symbol: '♎',
    dates: '23 September – 22 October',
    image: img7,
  },
  aqrab: {
    name: 'Aqrab (Chayon)',
    title: 'Aqrab',
    symbol: '♏',
    dates: '23 October – 21 November',
    image: img8,
  },
  qavs: {
    name: 'Qavs (Mergan)',
    title: 'Qavs',
    symbol: '♐',
    dates: '22 November – 21 December',
    image: img9,
  },
  jaddiy: {
    name: 'Jaddiy (Uloq)',
    title: 'Jaddiy',
    symbol: '♑',
    dates: '22 December – 19 January',
    image: img10,
  },
  dalv: {
    name: 'Dalv (Suvchi)',
    title: 'Dalv',
    symbol: '♒',
    dates: '20 January – 18 February',
    image: img11,
  },
  hut: {
    name: 'Hut (Baliqlar)',
    title: 'Hut',
    symbol: '♓',
    dates: '19 February – 20 March',
    image: img12,
  },
};

// from = boshlanish sanasi (oy × 100 + kun), masalan 21-mart = 321
// Jaddiy ro'yxatda ikki marta: yil boshi (1-yanvar) va yil oxiri (22-dekabr)
const SIGNS = [
  { from: 101, ...ZODIAC.jaddiy },
  { from: 120, ...ZODIAC.dalv },
  { from: 219, ...ZODIAC.hut },
  { from: 321, ...ZODIAC.hamal },
  { from: 420, ...ZODIAC.savr },
  { from: 521, ...ZODIAC.javzo },
  { from: 621, ...ZODIAC.saraton },
  { from: 723, ...ZODIAC.asad },
  { from: 823, ...ZODIAC.sunbula },
  { from: 923, ...ZODIAC.mezon },
  { from: 1023, ...ZODIAC.aqrab },
  { from: 1122, ...ZODIAC.qavs },
  { from: 1222, ...ZODIAC.jaddiy },
];

export function getZodiac(birthDateString) {
  const date = dayjs(birthDateString);
  // month() 0 dan boshlanadi, shuning uchun + 1
  const code = (date.month() + 1) * 100 + date.date();

  let found = SIGNS[0];
  for (const sign of SIGNS) {
    if (code >= sign.from) {
      found = sign;
    }
  }
  return found; // { name, title, symbol, dates, image, from }
}
