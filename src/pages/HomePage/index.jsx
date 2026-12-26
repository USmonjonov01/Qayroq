import Blade from '../../components/Blade'
import Countdown from '../../components/Countdown'
import { Stack } from '../../components/layout'
import Panel from '../../components/Panel'
import TaskList from '../../components/TaskList'
import Verdict from '../../components/Verdict'
import { Title } from './style'

export default function HomePage({ tasks, unfinished, verdict, onOpenTask }) {
  const left = tasks.filter((task) => task.status !== 'done').length

  return (
    <Stack>
      <header>
        <Title>{left ? `${left} ta qirra hali o'tmas` : 'Bugun tig\' o\'tkir'}</Title>
        <Countdown />
      </header>

      <Blade tasks={tasks} onOpen={onOpenTask} />

      <Verdict text={verdict.text} />

      <Panel title="Qarzlar">
        <TaskList tasks={unfinished} onOpen={onOpenTask} />
      </Panel>
    </Stack>
  )
}
