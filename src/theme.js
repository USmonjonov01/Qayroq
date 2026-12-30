import { theme } from 'antd'

// Rang faqat ma'no beradi: yo'nalish, bajarildi yoki yiqildi. Qora: bosiladigan joy.
export const colors = {
  bg: '#e9ecf3',
  panel: '#ffffff',
  sunken: '#f4f6fa',
  border: '#d6dae5',
  text: '#15161c',
  muted: '#5b6073',
  spark: '#2f4bff',
  good: '#0f7a55',
  bad: '#c52f3a',
  console: '#15161c',
  consoleText: '#eef0f6',
  algorithm: '#2f4bff',
  output: '#7434d6',
  react: '#007a70',
  review: '#c4236b',
}

export const fonts = {
  display: "'Unbounded Variable', sans-serif",
  body: "'Golos Text Variable', system-ui, sans-serif",
  code: "'Fira Code Variable', monospace",
}

// Imzo: qayrab chiqarilgandek qiya kesilgan qirra.
export const bevel = (size) => `polygon(0 0, calc(100% - ${size}px) 0, 100% ${size}px, 100% 100%, 0 100%)`

export const antdTheme = {
  algorithm: theme.defaultAlgorithm,
  token: {
    colorPrimary: colors.text,
    colorInfo: colors.spark,
    colorLink: colors.spark,
    colorText: colors.text,
    colorBorder: colors.border,
    colorSuccess: colors.good,
    colorError: colors.bad,
    fontFamily: fonts.body,
    fontSize: 15,
    borderRadius: 10,
    controlHeight: 40,
    controlHeightLG: 50,
  },
}
