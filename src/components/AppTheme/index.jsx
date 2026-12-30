import { ConfigProvider } from 'antd'
import { antdTheme } from '../../theme'
import { useThemeMode } from '../../themeMode'

export default function AppTheme({ children }) {
  return <ConfigProvider theme={antdTheme(useThemeMode())}>{children}</ConfigProvider>
}
