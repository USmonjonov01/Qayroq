import { useEffect, useRef, useState } from 'react'
import { Button, Input } from 'antd'
import Panel from '../Panel'
import { runInWorker } from '../../runner/run'
import { checkExpression, MAX_EXPRESSION, protectedCodes } from '../../runner/guard'
import { methods } from './methods'
import { Hint, Note, Output, Row } from './style'

export default function MethodLab({ onBlockedInput }) {
  const [code, setCode] = useState('')
  const [output, setOutput] = useState(null)
  const stop = useRef(null)
  useEffect(() => () => stop.current?.(), [])
  const used = [...new Set([...code.matchAll(/([A-Za-z]+)\s*\(/g)].map((m) => m[1]))].filter((name) => Object.hasOwn(methods, name))
  const block = (event) => { event.preventDefault(); onBlockedInput() }

  const run = () => {
    stop.current?.()
    const problem = checkExpression(code, protectedCodes())
    if (problem) { setOutput({ error: true, text: problem }); return }
    setOutput(null)
    stop.current = runInWorker({ mode: 'expression', code }, (message) => {
      if (message.type === 'value') setOutput({ text: message.text })
      if (message.type === 'error') setOutput({ error: true, text: message.text })
    })
  }

  return <Panel title="Metodni sinash">
    <Note>Bitta ifoda yoziladi. Topshiriqdagi kod va qiymatlar ishlamaydi.</Note>
    <Row>
      <Input value={code} maxLength={MAX_EXPRESSION} onChange={(e) => setCode(e.target.value)} onPressEnter={run} onPaste={block} onDrop={block} placeholder="[4, 5, 6].slice(1)" aria-label="Sinab ko'riladigan ifoda" autoComplete="off" spellCheck={false} />
      <Button onClick={run} disabled={!code.trim()}>Sinash</Button>
    </Row>
    {output && <Output $error={output.error} role="status">{output.text}</Output>}
    {used.map((name) => <Hint key={name}><code>{name}</code>: {methods[name]}</Hint>)}
  </Panel>
}
