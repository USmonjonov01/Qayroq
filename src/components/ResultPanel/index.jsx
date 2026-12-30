import { useState } from 'react'
import { Button, Input, Tag } from 'antd'
import { Stack } from '../layout'
import { formatTime } from '../taskMeta'
import { Actions, Meta, Reply, Section as Box, Tests, Text, Title } from './style'

// Natija chap oynaning ichida turadi, shuning uchun karta emas, oddiy bo'lim.
function Section({ title, children }) {
  return <Box><h2>{title}</h2>{children}</Box>
}

const errorText = (error, fallback) => error.response?.data?.error || error.message || fallback

export default function ResultPanel({ task, attempt, attempts = [], result, onExplain, onAnalyze }) {
  const [answer, setAnswer] = useState(attempt.explanation || '')
  const [blocked, setBlocked] = useState(false)
  const [sending, setSending] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [error, setError] = useState('')
  const passedCount = result.tests.filter((test) => test.passed).length
  const passed = Boolean(result.passed)
  const overtime = attempt.seconds > task.minutes * 60
  const blockPaste = (event) => { event.preventDefault(); setBlocked(true) }

  const run = async (setBusy, action, fallback) => {
    setError('')
    setBusy(true)
    try { await action() } catch (err) { setError(errorText(err, fallback)) } finally { setBusy(false) }
  }

  return <Stack>
    <header>
      <Title $passed={passed}>{passed ? "Testlardan o'tdi" : "Testlardan o'tmadi"}</Title>
      <Meta>Urinish #{attempts.length || 1}. Vaqt: {formatTime(attempt.seconds)} / {formatTime(task.minutes * 60)}{overtime ? ' (limitdan oshdi)' : ''}. Paste: {attempt.pastes}. Sahifadan chiqish: {attempt.leaves}.</Meta>
    </header>
    <Section title={`Testlar: ${passedCount} / ${result.tests.length}`}>
      <Tests>{result.tests.map((test, index) => <li key={`${test.name}-${index}`} data-failed={!test.passed}>{test.name}<small>{test.passed ? "O'tdi" : 'Yiqildi'}{test.hidden && ', yashirin test'}</small></li>)}</Tests>
    </Section>
    {error && <Meta role="alert">{error}</Meta>}
    <Section title="AI tahlili">
      {result.review
        ? <><Text>{result.review}</Text>{result.weakness && <Text><strong>Zaif joy:</strong> {result.weakness}</Text>}</>
        : <>
          <Meta>Natija testlar bo'yicha. Kodingiz haqida fikr kerak bo'lsa, AI'dan so'rang.</Meta>
          <Actions><Button loading={analyzing} onClick={() => run(setAnalyzing, () => onAnalyze(attempt.id), "AI tahlilini olib bo'lmadi.")}>AI tahlil so'rash</Button></Actions>
        </>}
    </Section>
    {result.question && <Section title={result.question}>
      {result.feedback
        ? <><Meta>Sizning izohingiz</Meta><Text>{result.explanation}</Text><Reply $good={result.understood} role="status"><strong>{result.understood ? 'Tushungansiz.' : 'Hali yuzaki.'}</strong> {result.feedback}</Reply></>
        : <>
          <Input.TextArea value={answer} onChange={(e) => setAnswer(e.target.value)} onPaste={blockPaste} onDrop={blockPaste} autoSize={{ minRows: 3 }} placeholder="O'z so'zingiz bilan yozing" aria-label={result.question} />
          {blocked && <Meta role="alert">Paste ishlamaydi, qo'lda yozing.</Meta>}
          <Actions><Button type="primary" loading={sending} disabled={answer.trim().length < 10} onClick={() => run(setSending, () => onExplain(answer.trim(), attempt.id), "Izohni yuborib bo'lmadi.")}>Izohni yuborish</Button></Actions>
        </>}
    </Section>}
    {result.hints?.length > 0 && <Section title="Yechim davomida berilgan ishoralar">{result.hints.map((item, index) => <div key={index} style={{ padding: '8px 0' }}><Meta>{index + 1}. {item.focus}</Meta><Text style={{ whiteSpace: 'pre-wrap' }}>{item.hint}</Text></div>)}</Section>}
    {attempts.length > 1 && <Section title="Urinishlar tarixi">{attempts.map((item, index) => <details key={item.id} style={{ padding: '8px 0' }}><summary style={{ cursor: 'pointer' }}>#{attempts.length - index}, {formatTime(item.seconds)} <Tag color={item.passed ? 'success' : 'error'}>{item.passed ? 'Muvaffaqiyatli' : 'Xatoli'}</Tag></summary><pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{item.answer}</pre>{item.explanation && <><Meta>Yechim izohi:</Meta><Text>{item.explanation}</Text></>}</details>)}</Section>}
  </Stack>
}
