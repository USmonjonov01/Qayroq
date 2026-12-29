// Kod alohida oqimda ishlaydi: sahifani qotirmaydi, sessiyani ko'rmaydi.
import { format } from './format'

const LIMIT = 200
let count = 0
const post = self.postMessage.bind(self)
const print = (...args) => {
  count += 1
  if (count <= LIMIT) post({ type: 'log', text: args.map((a) => format(a)).join(' ').slice(0, 1000) })
  else if (count === LIMIT + 1) post({ type: 'log', text: `... ${LIMIT} tadan ortiq qator ko'rsatilmaydi` })
}
const fakeConsole = { log: print, info: print, warn: print, error: print, debug: print, table: print }

// Server bilan bir xil taqqoslash: natija JSON orqali o'tadi.
const same = (a, b) => {
  if (a === b) return true
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b || Array.isArray(a) !== Array.isArray(b)) return false
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every((k) => Object.hasOwn(b, k) && same(a[k], b[k]))
}

self.addEventListener('unhandledrejection', (event) => {
  event.preventDefault()
  post({ type: 'error', text: format(event.reason) })
})

self.onmessage = ({ data }) => {
  const { mode, code, functionName, examples = [] } = data
  try {
    if (mode === 'expression') {
      const value = new Function(`"use strict"; return (${code}\n)`)()
      post({ type: 'value', text: format(value, 1) })
    } else {
      const source = code.replace(/^\s*export\s+(default\s+)?/gm, '')
      const name = /^[A-Za-z_$][\w$]*$/.test(functionName ?? '') ? functionName : null
      const target = new Function('console', `${source}\n;return ${name ? `typeof ${name} === 'function' ? ${name} : undefined` : 'undefined'}`)(fakeConsole)
      if (examples.length && !target) post({ type: 'error', text: `"${name}" funksiyasi topilmadi.` })
      else examples.forEach((example, index) => {
        const title = example.name || `Misol ${index + 1}`
        try {
          const raw = target(...structuredClone(example.input))
          const actual = JSON.parse(JSON.stringify({ value: raw })).value
          post({ type: 'example', title, passed: same(actual, example.expected), input: JSON.stringify(example.input), expected: format(example.expected, 1), actual: format(raw, 1) })
        } catch (error) {
          post({ type: 'example', title, passed: false, input: JSON.stringify(example.input), expected: format(example.expected, 1), actual: format(error) })
        }
      })
    }
  } catch (error) {
    post({ type: 'error', text: format(error) })
  }
  post({ type: 'done' })
}
