// VAQTINCHALIK ma'lumot. Faqat UI ko'rinishi uchun.
// Haqiqiy sxema va API qatlami tayyor bo'lgach, bu fayl o'chiriladi.

export const todayTasks = [
  {
    id: '1', type: 'algorithm', level: '7 kyu', title: 'Unli harflarni sanash', minutes: 6, status: 'done', spent: 290,
    description: 'countVowels(str) funksiyasini yozing: satrdagi unli harflar (a, e, i, o, u) sonini qaytarsin.',
    starter: 'function countVowels(str) {\n  \n}',
  },
  {
    id: '2', type: 'algorithm', level: '7 kyu', title: 'Takrorlanmas birinchi harf', minutes: 8, status: 'todo',
    description: 'firstUnique(str) satrda faqat bir marta uchragan birinchi belgini qaytarsin. Bunday belgi bo\'lmasa, null.',
    starter: 'function firstUnique(str) {\n  \n}',
  },
  {
    id: '3', type: 'output', level: '1-daraja', title: 'Bu kod nima chiqaradi?', minutes: 3, status: 'todo',
    description: 'for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0)\n}',
    starter: '',
  },
  {
    id: '4', type: 'react', level: '1-daraja', title: 'Counter komponenti', minutes: 7, status: 'todo',
    description: '+1, -1 va Reset tugmali Counter yozing. Qiymat 0 dan pastga tushmasin.',
    starter: 'function Counter() {\n  \n}',
  },
  {
    id: '5', type: 'review', level: '1-daraja', title: 'Yashirin xatoni toping', minutes: 6, status: 'todo',
    description: 'const getTop = (scores, n) =>\n  scores.sort((a, b) => b - a).slice(0, n)\n\n// Testlar o\'tadi, lekin chaqiruvchi kodda muammo chiqyapti. Nega?',
    starter: '',
  },
]

export const unfinished = [
  { id: '9', type: 'react', level: '1-daraja', title: 'Kechagi: Todo ro\'yxati', minutes: 10, status: 'missed' },
]

export const stats = {
  today: { done: 1, total: 5, avgSeconds: 290 },
  yesterday: { done: 4, total: 5, avgSeconds: 372 },
  streak: 3,
}

export const verdict = {
  text: 'Kecha React topshirig\'ini tashlab ketdingiz. Bu tasodif emas: qiyin joyga kelganda to\'xtayapsiz. Algoritmda tezlik yaxshi, lekin 7 kyu sizni o\'stirmaydi.',
}

export const profile = {
  name: 'Azizbek',
  role: 'Frontend dasturchi',
  streak: 3,
  solved: 42,
  levels: [
    { type: 'algorithm', level: '7 kyu', percent: 35 },
    { type: 'output', level: '1-daraja', percent: 60 },
    { type: 'react', level: '1-daraja', percent: 20 },
    { type: 'review', level: '1-daraja', percent: 45 },
  ],
}

// Oxirgi 30 kun: har kuni bajarilgan topshiriqlar soni (0-5). Oxirgisi bugun.
export const history = [5, 4, 5, 0, 3, 5, 5, 4, 2, 5, 5, 5, 1, 0, 4, 5, 5, 3, 4, 5, 2, 5, 4, 5, 2, 4, 0, 5, 4, 1]

// Har yo'nalishda o'rtacha yechish vaqti (daqiqa).
export const speed = [
  { week: '1-hafta', minutes: 8.4 },
  { week: '2-hafta', minutes: 7.9 },
  { week: '3-hafta', minutes: 8.1 },
  { week: '4-hafta', minutes: 7.0 },
  { week: '5-hafta', minutes: 6.6 },
  { week: '6-hafta', minutes: 6.2 },
]

export const stamps = [
  { title: 'Birinchi uchqun', rule: 'Birinchi topshiriqni yechish', earned: true },
  { title: 'Bir hafta', rule: '7 kun ketma-ket', earned: false },
  { title: 'Toza qo\'l', rule: '20 javob paste urinishisiz', earned: true },
  { title: 'Ovchi', rule: '10 ta yashirin xato topish', earned: false },
  { title: '6 kyu', rule: 'Algoritmda 6 kyu darajasi', earned: false },
]

export const verdictHistory = [
  { date: '23-dekabr', text: 'To\'rttasini yechdingiz, lekin eng qiyinini qoldirdingiz.' },
  { date: '22-dekabr', text: 'Reduce o\'rniga uchta ichma-ich sikl. Ishlaydi, lekin o\'qib bo\'lmaydi.' },
  { date: '21-dekabr', text: 'Besh topshiriqdan besh. Endi shuni ertaga ham takrorlang.' },
]

// Hamma topshiriq uchun bitta namunaviy natija.
export const result = {
  tests: [
    { name: 'Oddiy satr', passed: true },
    { name: 'Bo\'sh satr', passed: true },
    { name: 'Katta va kichik harf aralash', passed: false, hidden: true },
  ],
  review: 'Yechim ishlaydi, lekin siz satrni har belgi uchun qayta aylanib chiqyapsiz. Uzun satrda bu sekin. Avval har belgi sonini bir marta sanab oling.',
  question: 'Nega aynan shu usulni tanladingiz?',
}
