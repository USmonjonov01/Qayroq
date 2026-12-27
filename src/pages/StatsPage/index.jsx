import { Columns, Stack } from '../../components/layout'
import Panel from '../../components/Panel'
import SpeedChart from '../../components/SpeedChart'
import UptimeStrip from '../../components/UptimeStrip'
import Weaknesses from '../../components/Weaknesses'
import { formatTime } from '../../components/taskMeta'
import { Numbers, Past } from './style'

export default function StatsPage({ stats, history, speed, verdictHistory, weaknesses }) {
  const { today, yesterday, streak } = stats
  const numbers = [
    ['Bugun', `${today.done} / ${today.total}`],
    ['Kecha', `${yesterday.done} / ${yesterday.total}`],
    ['Tezlik, bugun', today.done ? formatTime(today.avgSeconds) : '—'],
    ['Tezlik, kecha', formatTime(yesterday.avgSeconds)],
    ['Ketma-ket', `${streak} kun`],
  ]

  return (
    <Stack>
      <Numbers>
        {numbers.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </Numbers>

      <Panel title="Oxirgi 30 kun">
        <UptimeStrip days={history} />
      </Panel>

      <Panel title="Zaif joylaringiz">
        <Weaknesses items={weaknesses} />
      </Panel>

      <Columns>
        <Panel title="O'rtacha yechish vaqti">
          <SpeedChart data={speed} />
        </Panel>
        <Panel title="Oldingi xulosalar">
          <Past>
            {verdictHistory.map((item) => (
              <li key={item.date}>
                <time>{item.date}</time>
                {item.text}
              </li>
            ))}
          </Past>
        </Panel>
      </Columns>
    </Stack>
  )
}
