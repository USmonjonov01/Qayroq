import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppTheme from './components/AppTheme'
import Preview from './preview/Preview'
import '@fontsource-variable/unbounded'
import '@fontsource-variable/golos-text'
import '@fontsource-variable/fira-code'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppTheme>
      <Preview />
    </AppTheme>
  </StrictMode>,
)
