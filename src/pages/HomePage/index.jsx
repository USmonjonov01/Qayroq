import Blade from '../../components/Blade'
import Countdown from '../../components/Countdown'
import { Stack } from '../../components/layout'
import Panel from '../../components/Panel'
import TaskList from '../../components/TaskList'
import TodayStatus from '../../components/TodayStatus'
import Verdict from '../../components/Verdict'
import { Title } from './style'

export default function HomePage({ tasks, unfinished, verdict, onOpenTask, generating = false, generationError = null, onGenerateToday }) {
  const left = tasks.filter((task) => task.status !== 'done').length
  return (
    <Stack>
      <header>
        <Title>{!tasks.length ? 'Bugungi qirralar hali tayyor emas' : left ? `${left} ta qirra hali o'tmas` : 'Bugun tig\' o\'tkir'}</Title>
        <Countdown />
      </header>
      {tasks.length > 0 && <Blade tasks={tasks} onOpen={onOpenTask} />}
      {tasks.length < 5 && <TodayStatus generating={generating} error={generationError} onRetry={onGenerateToday} />}
      <Verdict {...verdict} />
      <Panel title="Qarzlar">
        <TaskList tasks={unfinished} onOpen={onOpenTask} />
      </Panel>
    </Stack>
  )
}
