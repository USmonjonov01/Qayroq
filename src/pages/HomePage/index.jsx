import { Button } from 'antd'
import Blade from '../../components/Blade'
import Countdown from '../../components/Countdown'
import { Stack } from '../../components/layout'
import Panel from '../../components/Panel'
import TaskList from '../../components/TaskList'
import TodayStatus from '../../components/TodayStatus'
import Verdict from '../../components/Verdict'
import { Title } from './style'

export default function HomePage({ tasks, testTasks = [], unfinished, verdict, onOpenTask, onGenerateTestSet, generatingTests, generating = false, generationError = null, onGenerateToday }) {
  const left = tasks.filter((task) => task.status !== 'done').length
  return (
    <Stack>
      <header>
        <Title>{!tasks.length ? 'Bugungi qirralar hali tayyor emas' : left ? `${left} ta qirra hali o'tmas` : 'Bugun tig\' o\'tkir'}</Title>
        <Countdown />
      </header>
      {tasks.length > 0 && <Blade tasks={tasks} onOpen={onOpenTask} />}
      {tasks.length < 5 && <TodayStatus generating={generating} error={generationError} onRetry={onGenerateToday} />}
      <Verdict text={verdict.text} />
      <Panel title="Test rejimi">
        <p>Bu topshiriqlar alohida saqlanadi va asosiy kunlik statistika hamda topshiriqlarga qo‘shilmaydi.</p>
        <Button type="primary" onClick={onGenerateTestSet} loading={generatingTests}>Yangi test to‘plami yaratish</Button>
        {testTasks.length > 0 && <div style={{ marginTop: 16 }}><TaskList tasks={testTasks} onOpen={onOpenTask} /></div>}
      </Panel>
      <Panel title="Qarzlar">
        <TaskList tasks={unfinished} onOpen={onOpenTask} />
      </Panel>
    </Stack>
  )
}
