import { useState } from 'react'
import { Button, Tag } from 'antd'
import CodeEditor from '../../components/CodeEditor'
import Panel from '../../components/Panel'
import { formatTime, typeLabel } from '../../components/taskMeta'
import useAttempt from '../../hooks/useAttempt'
import { Bar, Clock, Description, Stack } from './style'

// Sahifaga key={task.id} bering, aks holda taymer keyingi topshiriqqa o'tib ketadi.
export default function TaskPage({ task, initialSeconds = 0, submitting = false, onSubmit }) {
  const [answer, setAnswer] = useState(task.starter ?? '')
  const { seconds, leaves, pastes, countPaste } = useAttempt(initialSeconds)
  const unchanged = answer.trim() === (task.starter ?? '').trim()

  return (
    <Stack>
      <Bar>
        <Tag>{typeLabel[task.type]}</Tag>
        <Tag>{task.level}</Tag>
        {leaves > 0 && <Tag color="warning">Sahifadan chiqish: {leaves}</Tag>}
        {pastes > 0 && <Tag color="error">Paste urinishi: {pastes}</Tag>}
        <Clock $over={seconds > task.minutes * 60}>
          {formatTime(seconds)} / {formatTime(task.minutes * 60)}
        </Clock>
      </Bar>

      <Panel title={task.title}>
        <Description>{task.description}</Description>
      </Panel>

      <CodeEditor value={answer} onChange={setAnswer} onBlockedInput={countPaste} />

      <Button
        type="primary"
        size="large"
        disabled={unchanged || submitting}
        loading={submitting}
        onClick={() => onSubmit({ taskId: task.id, answer, seconds, leaves, pastes })}
      >
        Javobni topshirish
      </Button>
    </Stack>
  )
}
