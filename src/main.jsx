import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider } from 'antd'
import { antdTheme } from './theme'
import Preview from './preview/Preview'
import '@fontsource-variable/unbounded'
import '@fontsource-variable/golos-text'
import '@fontsource-variable/fira-code'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ConfigProvider theme={antdTheme}>
      <Preview />
    </ConfigProvider>
  </StrictMode>,
)
