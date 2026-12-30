import { theme } from 'antd'

// Rang faqat ma'no beradi: yo'nalish, bajarildi yoki yiqildi. Matn rangi: bosiladigan joy.
export const palettes = {
  light: {
    bg: '#e9ecf3',
    panel: '#ffffff',
    sunken: '#f4f6fa',
    border: '#d6dae5',
    text: '#15161c',
    muted: '#5b6073',
    slab: '#15161c',
    partial: '#bfe5d5',
    spark: '#2f4bff',
    good: '#0f7a55',
    bad: '#c52f3a',
    console: '#15161c',
    consoleText: '#eef0f6',
    algorithm: '#2f4bff',
    output: '#7434d6',
    react: '#007a70',
    review: '#c4236b',
  },
  dark: {
    bg: '#101117',
    panel: '#191b24',
    sunken: '#222531',
    border: '#333747',
    text: '#eceef5',
    muted: '#a0a6ba',
    slab: '#2b2f40',
    partial: '#245443',
    spark: '#8b9bff',
    good: '#4fd1a0',
    bad: '#ff7b84',
    console: '#08090d',
    consoleText: '#eef0f6',
    algorithm: '#8b9bff',
    output: '#bd9bfa',
    react: '#3fd0c0',
    review: '#f57ab8',
  },
}

// Komponentlar CSS o'zgaruvchisini oladi, qiymatini esa tanlangan mavzu beradi.
export const colors = Object.fromEntries(Object.keys(palettes.light).map((key) => [key, `var(--c-${key})`]))

// Oq yozuvli to'liq rangli bloklar: ikkala mavzuda bir xil.
export const solid = {
  algorithm: '#2f4bff',
  output: '#7434d6',
  react: '#007a70',
  review: '#c4236b',
  good: '#0f7a55',
}

export const fonts = {
  display: "'Unbounded Variable', sans-serif",
  body: "'Golos Text Variable', system-ui, sans-serif",
  code: "'Fira Code Variable', monospace",
}

// Imzo: qayrab chiqarilgandek qiya kesilgan qirra.
export const bevel = (size) => `polygon(0 0, calc(100% - ${size}px) 0, 100% ${size}px, 100% 100%, 0 100%)`

// antd ranglardan o'zi yangi tuslar hisoblaydi, shuning uchun unga haqiqiy qiymat kerak.
export const antdTheme = (mode) => {
  const c = palettes[mode]
  return {
    algorithm: mode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      colorPrimary: c.spark,
      colorInfo: c.spark,
      colorLink: c.spark,
      colorText: c.text,
      colorBorder: c.border,
      colorBgContainer: c.panel,
      colorBgElevated: c.panel,
      colorSuccess: c.good,
      colorError: c.bad,
      fontFamily: fonts.body,
      fontSize: 15,
      borderRadius: 10,
      controlHeight: 40,
      controlHeightLG: 50,
    },
    components: {
      Button: {
        colorPrimary: c.text,
        colorPrimaryHover: c.muted,
        colorPrimaryActive: c.text,
        primaryColor: c.panel,
        primaryShadow: 'none',
      },
    },
  }
}
