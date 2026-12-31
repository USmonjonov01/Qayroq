import Countdown from '../../components/Countdown'
import DayPath from '../../components/DayPath'
import Debts from '../../components/Debts'
import { Columns, PageHead, Stack } from '../../components/layout'
import NextTask from '../../components/NextTask'
import Panel from '../../components/Panel'
import TodayStatus from '../../components/TodayStatus'
import TopicList from '../../components/TopicList'
import Verdict from '../../components/Verdict'
import { AllDone, Meter } from './style'

export default function HomePage({ tasks, unfinished, verdict, onOpenTask, generating = false, generationError = null, onGenerateToday }) {
  const done = tasks.filter((task) => task.status === 'done').length
  const next = tasks.find((task) => task.status !== 'done')
  const title = !tasks.length ? "Bugungi topshiriqlar hali yo'q" : next ? `${tasks.length - done} ta qadam qoldi` : "Bugun tig' o'tkir"

  return (
    <Stack>
      <PageHead>
        <h1>{title}</h1>
        <Countdown />
      </PageHead>

      {tasks.length > 0 && (
        <Meter role="img" aria-label={`${tasks.length} tadan ${done} tasi bajarildi`}>
          {tasks.map((task) => <span key={task.id} data-done={task.status === 'done'} />)}
        </Meter>
      )}

      <Columns>
        <Stack>
          {next && <NextTask task={next} onOpen={onOpenTask} />}
          {tasks.length > 0 && !next && <AllDone><h2>Hammasi bajarildi</h2><p>Ertangi 5 ta topshiriq avtomatik keladi.{unfinished.length > 0 && ' Qolgan vaqtda qarzlarni yoping.'}</p></AllDone>}
          {tasks.length < 5 && <TodayStatus generating={generating} error={generationError} onRetry={onGenerateToday} />}
          {tasks.length > 0 && <Panel title="Bugungi yo'l"><DayPath tasks={tasks} currentId={next?.id} onOpen={onOpenTask} /></Panel>}
        </Stack>
        <Stack>
          <Verdict {...verdict} />
          <TopicList tasks={tasks} />
          <Panel title={unfinished.length ? `Qarzlar: ${unfinished.length}` : 'Qarzlar'}>
            <Debts tasks={unfinished} onOpen={onOpenTask} />
          </Panel>
        </Stack>
      </Columns>
    </Stack>
  )
}
