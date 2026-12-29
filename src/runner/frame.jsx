// Ajratilgan iframe ichida ishlaydi: foydalanuvchining React komponentini render qiladi.
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import * as ReactDOMClient from 'react-dom/client'
import * as JSXRuntime from 'react/jsx-runtime'
import * as Router from 'react-router-dom'
import * as styled from 'styled-components'
import { transform } from 'sucrase'
import { format } from './format'

// CommonJS'ga o'girilgan importlar to'g'ri ishlashi uchun.
const cjs = (module) => ({ ...module, __esModule: true, default: module.default ?? module })
const modules = {
  react: cjs(React),
  'react-dom': cjs(ReactDOM),
  'react-dom/client': cjs(ReactDOMClient),
  'react/jsx-runtime': JSXRuntime,
  'react-router-dom': cjs(Router),
  'react-router': cjs(Router),
  'styled-components': cjs(styled),
}
const require = (name) => {
  if (name.endsWith('.css')) return {}
  if (!modules[name]) throw new Error(`"${name}" bu yerda yo'q. Mavjud: react, react-dom, react-router-dom, styled-components.`)
  return modules[name]
}

const send = (type, text) => window.parent.postMessage({ source: 'qayroq-frame', type, text }, '*')
const print = (...args) => send('log', args.map((a) => format(a)).join(' ').slice(0, 1000))
let logs = 0
for (const method of ['log', 'info', 'warn', 'error']) {
  console[method] = (...args) => { if ((logs += 1) <= 200) print(...args) }
}
window.addEventListener('error', (event) => send('error', event.message))
window.addEventListener('unhandledrejection', (event) => send('error', format(event.reason)))

class Boundary extends React.Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error) { send('error', format(error)) }
  render() { return this.state.error ? null : this.props.children }
}

const findComponent = (code) => {
  const body = /export\s+default/.test(code) ? code : `${code}\n;module.exports.default = ${[...code.matchAll(/(?:function|const|class)\s+([A-Z][a-z]\w*)/g)].at(-1)?.[1] ?? 'undefined'}`
  const compiled = transform(body, { transforms: ['jsx', 'imports'], jsxRuntime: 'automatic', production: true }).code
  const module = { exports: {} }
  new Function('require', 'module', 'exports', 'React', compiled)(require, module, module.exports, React)
  return module.exports.default
}

let root = null
window.addEventListener('message', ({ data, source }) => {
  if (source !== window.parent || data?.type !== 'render') return
  try {
    const Component = findComponent(data.code)
    if (!Component) throw new Error('Komponent topilmadi. "export default function ..." yozing.')
    try { window.history.replaceState(null, '', '/') } catch { /* manzil o'zgarmasa ham ishlaydi */ }
    // Kodda router bo'lmasa, useNavigate kabi hooklar ishlashi uchun o'raladi.
    const element = /Router/.test(data.code) ? <Component /> : <Router.MemoryRouter><Component /></Router.MemoryRouter>
    root ??= ReactDOMClient.createRoot(document.getElementById('root'), { onCaughtError: () => {} })
    root.render(<Boundary>{element}</Boundary>)
  } catch (error) {
    send('error', format(error))
  }
})
send('ready')
