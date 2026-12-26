import { useState } from 'react'
import { Button, Input } from 'antd'
import { Stack } from '../../components/layout'
import Panel from '../../components/Panel'
import { formatTime } from '../../components/taskMeta'
import { Actions, Meta, Tests, Text, Title } from './style'

// result: { tests: [{ name, passed, hidden }], review, question }
export default function ResultPage({ task, attempt, result, onAnswer, sending = false, onClose }) {
  const [answer, setAnswer] = useState('')
  const [sent, setSent] = useState(false)
  const [blocked, setBlocked] = useState(false)

  const passedCount = result.tests.filter((test) => test.passed).length
  const passed = passedCount === result.tests.length
  const overtime = attempt.seconds > task.minutes * 60

  const blockPaste = (event) => {
    event.preventDefault()
    setBlocked(true)
  }

  const [sendError, setSendError] = useState('')

  const send = async () => {
    setSendError('')
    try {
      await onAnswer(answer.trim())
      setSent(true)
    } catch (error) {
      setSendError(error.response?.data?.error || error.message || 'Izohni yuborib bo‘lmadi.')
    }
  }

  return (
    <Stack>
      <header>
        <Title $passed={passed}>{passed ? 'Testlardan o\'tdi' : 'Testlardan o\'tmadi'}</Title>
        <Meta>
          {task.title}. Vaqt: {formatTime(attempt.seconds)} / {formatTime(task.minutes * 60)}
          {overtime && ' (limitdan oshdi)'}. Paste urinishi: {attempt.pastes}. Sahifadan chiqish: {attempt.leaves}.
        </Meta>
      </header>

      <Panel title={`Testlar: ${passedCount} / ${result.tests.length}`}>
        <Tests>
          {result.tests.map((test) => (
            <li key={test.name} data-failed={!test.passed}>
              {test.name}
              <small>
                {test.passed ? 'O\'tdi' : 'Yiqildi'}
                {test.hidden && ', yashirin test'}
              </small>
            </li>
          ))}
        </Tests>
      </Panel>

      <Panel title="Kod sifati bo'yicha AI izohi">
        <Text>{result.review}</Text>
      </Panel>

      <Panel title={result.question}>
        {sent ? (
          <Text role="status">Izohingiz topshirildi.</Text>
        ) : (
          <>
            <Input.TextArea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onPaste={blockPaste}
              onDrop={blockPaste}
              autoSize={{ minRows: 3 }}
              placeholder="O'z so'zingiz bilan tushuntiring"
              aria-label={result.question}
            />
            {blocked && <Meta role="alert">Paste ishlamaydi, qo'lda yozing.</Meta>}
            {sendError && <Meta role="alert">{sendError}</Meta>}
            <Actions>
              <Button type="primary" loading={sending} disabled={!answer.trim() || sending} onClick={send}>
                Izohni topshirish
              </Button>
            </Actions>
          </>
        )}
      </Panel>

      <div>
        <Button onClick={onClose}>Bosh sahifaga qaytish</Button>
      </div>
    </Stack>
  )
}
