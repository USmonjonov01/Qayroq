import { Tooltip } from 'antd'
import { Legend, Strip, Tick } from './style'

export default function UptimeStrip({ days }) {
  const done = days.reduce((sum, n) => sum + n, 0)
  const percent = Math.round((done / (days.length * 5)) * 100)

  return (
    <>
      <Strip role="img" aria-label={`Oxirgi ${days.length} kunda ${percent}% bajarilgan`}>
        {days.map((count, i) => (
          <Tooltip key={i} title={`${days.length - 1 - i} kun oldin: ${count} / 5`}>
            <Tick $done={count} />
          </Tooltip>
        ))}
      </Strip>
      <Legend>
        <span>Yashil: to'liq, kulrang: chala, qizil: o'tkazib yuborilgan</span>
        <span>{percent}% uyg'oq</span>
      </Legend>
    </>
  )
}
