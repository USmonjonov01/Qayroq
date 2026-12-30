import Calendar from '../../components/Calendar'
import { Columns, PageHead, Stack } from '../../components/layout'
import Panel from '../../components/Panel'
import SpeedChart from '../../components/SpeedChart'
import VerdictLog from '../../components/VerdictLog'
import Weaknesses from '../../components/Weaknesses'
import { formatTime } from '../../components/taskMeta'
import { Numbers } from './style'

export default function StatsPage({ stats, history, speed, verdictHistory, weaknesses = [] }) {
  const { today, yesterday, streak } = stats
  const time = (day) => (day.avgSeconds ? formatTime(day.avgSeconds) : '—')
  const numbers = [
    ['Bugun', `${today.done} / ${today.total}`, `Kecha ${yesterday.done} / ${yesterday.total}`],
    ["O'rtacha vaqt", time(today), `Kecha ${time(yesterday)}`],
    ['Ketma-ket', `${streak} kun`, streak ? 'Zanjirni uzmang' : "Bugundan boshlang"],
  ]

  return (
    <Stack>
      <PageHead><h1>{weaknesses.length ? `Eng zaif joy: ${weaknesses[0].topic}` : 'Statistika'}</h1></PageHead>
      <Numbers>
        {numbers.map(([label, value, note]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
            <dd>{note}</dd>
          </div>
        ))}
      </Numbers>
      <Columns>
        <Stack>
          <Panel title="Zaif joylaringiz"><Weaknesses items={weaknesses} /></Panel>
          <Panel title="Oldingi xulosalar"><VerdictLog items={verdictHistory} /></Panel>
        </Stack>
        <Stack>
          <Panel title="Oxirgi 30 kun"><Calendar days={history} /></Panel>
          <Panel title="Haftalik o'rtacha yechish vaqti, daqiqa"><SpeedChart data={speed} /></Panel>
        </Stack>
      </Columns>
    </Stack>
  )
}
