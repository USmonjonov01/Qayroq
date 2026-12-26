import { theme } from 'antd'

// Har rang bitta ma'noni bildiradi.
export const colors = {
  bg: '#1b1f27',
  panel: '#242a35',
  border: '#363e4c',
  text: '#e9edf3',
  muted: '#96a1b3', // kulrang: qolgan hamma narsa
  spark: '#ff9f1c', // to'q sariq: bosiladigan joy
  good: '#3ecf8e', // yashil: bajarildi
  bad: '#ff6257', // qizil: o'tkazib yuborildi
}

export const fonts = {
  display: "'Big Shoulders Variable', sans-serif",
  body: "'Onest Variable', system-ui, sans-serif",
  code: "'JetBrains Mono Variable', monospace",
}

export const antdTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: colors.spark,
    colorBgBase: colors.bg,
    colorBgContainer: colors.panel,
    colorTextLightSolid: '#1b1206',
    fontFamily: fonts.body,
    borderRadius: 4,
  },
}
