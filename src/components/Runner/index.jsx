import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from 'antd'
import ReactPreview from '../ReactPreview'
import { runInWorker } from '../../runner/run'
import { copiesProtected, protectedCodes } from '../../runner/guard'
import { Console, Example, Head, Line, Toolbar, Wrap } from './style'

const BLOCKED = "Bu kod tugallanmagan \"natijani top\" topshirig'iga o'xshaydi. Uni terminalda ishga tushirib bo'lmaydi."

export default function Runner({ type, code, functionName, examples, actions }) {
  const [lines, setLines] = useState([])
  const [run, setRun] = useState(null)
  const [busy, setBusy] = useState(false)
  const stop = useRef(null)
  const isReact = type === 'react'
  const add = useCallback((line) => setLines((prev) => (prev.length < 300 ? [...prev, line] : prev)), [])
  useEffect(() => () => stop.current?.(), [])

  const start = () => {
    stop.current?.()
    setLines([])
    if (copiesProtected(code, protectedCodes())) {
      setRun(null)
      add({ type: 'error', text: BLOCKED })
      return
    }
    setRun((prev) => ({ id: (prev?.id ?? 0) + 1, code }))
    if (isReact) return
    setBusy(true)
    stop.current = runInWorker({ mode: 'run', code, functionName, examples }, (message) => {
      if (message.type === 'ready' || message.type === 'end') setBusy(false)
      else add(message)
    })
  }

  return <Wrap>
    <Toolbar><Button onClick={start} loading={busy} disabled={!code.trim()}>▶ Ishga tushirish</Button>{actions}</Toolbar>
    {isReact && run && <ReactPreview key={run.id} code={run.code} onMessage={add} />}
    {(lines.length > 0 || (run && !isReact)) && <Console aria-live="polite">
      <Head>Konsol</Head>
      {lines.map((line, index) => line.type === 'example'
        ? <Example key={index} $passed={line.passed}><strong>{line.passed ? '✓' : '✗'} {line.title}</strong>{`\nKirish: ${line.input}\nKutilgan: ${line.expected}\nChiqdi: ${line.actual}`}</Example>
        : <Line key={index} $error={line.type === 'error'}>{line.text}</Line>)}
      {!busy && lines.length === 0 && <Line $muted>Hech narsa chiqmadi. console.log yozib ko'ring.</Line>}
    </Console>}
  </Wrap>
}
