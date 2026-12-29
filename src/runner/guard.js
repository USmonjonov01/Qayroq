// Terminal orqali OUTPUT topshirig'ining javobini olib bo'lmasligi uchun tekshiruvlar.
const TOKEN = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`|\d+(?:\.\d+)?n?|[A-Za-z_$][\w$]*|===|!==|>>>|\*\*|=>|==|!=|<=|>=|&&|\|\||\?\?|\?\.|\+\+|--|\+=|-=|\*=|\/=|\.\.\.|\S/g

const tokenize = (code) => (String(code).match(TOKEN) ?? []).filter((t) => !t.startsWith('//') && !t.startsWith('/*'))
const isString = (t) => /^['"`]/.test(t)
const isNumber = (t) => /^\d/.test(t)
const normal = (t) => (isString(t) ? `"${t.slice(1, -1)}"` : t)
const TRIVIAL = new Set(['""', '" "', '","', '"-"'])

const METHOD_WORDS = new Set(['parseInt', 'parseFloat', 'Number', 'String', 'Boolean', 'Array', 'Object', 'isNaN', 'isFinite'])
const BANNED = new Set(['function', 'class', 'var', 'let', 'const', 'for', 'while', 'do', 'if', 'switch', 'return', 'await', 'async', 'yield', 'import', 'delete', 'throw', 'this', 'eval', 'Function', 'constructor', '__proto__', 'prototype', 'setTimeout', 'setInterval', 'Promise', 'console', 'globalThis', 'self', 'window', 'document', 'fetch', 'postMessage'])
const ASSIGN = new Set(['=', '+=', '-=', '*=', '/=', '++', '--'])

export const MAX_EXPRESSION = 80

// Metod sinash maydoni: bitta ifoda, topshiriqdagi qiymatlarsiz. Xato matni yoki null qaytaradi.
export const checkExpression = (input, protectedCodes = []) => {
  const code = input.trim()
  if (!code) return 'Ifoda yozing.'
  if (code.length > MAX_EXPRESSION || code.includes('\n')) return `Faqat bitta qisqa ifoda (${MAX_EXPRESSION} belgigacha).`
  if (code.includes('\\') || code.includes('`')) return 'Bu maydonda ` va \\ ishlatilmaydi.'
  const tokens = tokenize(code)
  if (tokens.includes(';')) return 'Faqat bitta ifoda, ";" ishlatilmaydi.'
  const banned = tokens.find((t) => BANNED.has(t) || ASSIGN.has(t))
  if (banned) return `"${banned}" bu maydonda ishlamaydi. Faqat metodni sinash mumkin.`
  if (tokens.some((t, i) => t === '+' && (isString(tokens[i - 1] ?? '') || isString(tokens[i + 1] ?? '')))) return 'Satrlarni "+" bilan ulab bo\'lmaydi.'
  const calls = tokens.some((t, i) => tokens[i + 1] === '(' && (tokens[i - 1] === '.' || METHOD_WORDS.has(t)))
  if (!calls) return 'Ifodada metod chaqiruvi bo\'lsin, masalan [1, 2].map(...) yoki parseInt(...).'

  const mine = tokens.map(normal)
  for (const source of protectedCodes) {
    const theirs = tokenize(source).map(normal)
    const literals = new Set(theirs.filter((t) => (isString(t) || isNumber(t)) && !TRIVIAL.has(t)))
    const shared = new Set(mine.filter((t) => literals.has(t)))
    const windows = new Set(theirs.map((_, i) => theirs.slice(i, i + 4).join(' ')))
    const copied = mine.some((_, i) => {
      const part = mine.slice(i, i + 4)
      return part.length === 4 && part.some((t) => literals.has(t)) && windows.has(part.join(' '))
    })
    if (copied || [...shared].some(isString) || shared.size >= 2) return 'Bu ifodada topshiriqdagi qiymatlar bor. Metodni boshqa qiymatlar bilan sinang.'
  }
  return null
}

const KEEP = new Set(['console', 'log', 'const', 'let', 'var', 'function', 'return', 'for', 'if', 'else', 'of', 'in', 'new', 'async', 'await', 'typeof', 'this', 'true', 'false', 'null', 'undefined'])
// O'zgaruvchi nomini almashtirish yordam bermasligi uchun nomlar bir xil belgiga o'tadi.
const shape = (line) => tokenize(line).map((t) => (/^[A-Za-z_$]/.test(t) && !KEEP.has(t) ? '§' : normal(t))).join('')

// Oddiy editor: ichiga OUTPUT topshirig'ining kodi ko'chirilganmi?
export const copiesProtected = (input, protectedCodes = []) => {
  const lines = new Set(String(input).split(/[\n;]/).map(shape))
  const mine = tokenize(input).map(normal)
  return protectedCodes.some((source) => {
    // Topshiriqdagi satr qiymatli chaqiruv, masalan parseInt('...'), alohida yozilsa ham ushlanadi.
    const theirs = tokenize(source).map(normal)
    const windows = new Set(theirs.map((_, i) => theirs.slice(i, i + 4).join(' ')))
    const reused = mine.some((_, i) => {
      const part = mine.slice(i, i + 4)
      return part.length === 4 && part.some((t) => isString(t) && !TRIVIAL.has(t)) && windows.has(part.join(' '))
    })
    if (reused) return true
    const raw = String(source).split(/[\n;]/).map((line) => ({ line, shaped: shape(line) })).filter((l) => l.shaped.length >= 8)
    const hits = raw.filter((l) => lines.has(l.shaped))
    const printedLiteral = hits.some((l) => l.line.includes('console.') && tokenize(l.line).some((t) => isString(t) || isNumber(t)))
    return printedLiteral || (hits.length >= 2 && hits.length >= raw.length * 0.4)
  })
}

const KEY = 'qayroq_output_guard'
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }
export const protectedCodes = () => Object.values(read())
// Tugallanmagan OUTPUT topshirig'ining kodi eslab qolinadi, tugagach o'chiriladi.
export const setProtected = (id, code) => {
  const all = read()
  if (code) all[id] = code
  else delete all[id]
  try { localStorage.setItem(KEY, JSON.stringify(all)) } catch { /* xotira yopiq */ }
}
