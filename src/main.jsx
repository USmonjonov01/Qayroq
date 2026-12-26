import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider } from 'antd'
import { antdTheme } from './theme'
import Preview from './preview/Preview'
import '@fontsource-variable/big-shoulders'
import '@fontsource-variable/onest'
import '@fontsource-variable/jetbrains-mono'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ConfigProvider theme={antdTheme}>
      <Preview />
    </ConfigProvider>
  </StrictMode>,
)
