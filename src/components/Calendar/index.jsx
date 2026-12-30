import { Tooltip } from 'antd'
import { Grid, Legend, Swatch } from './style'

const kind = (count) => (count >= 5 ? 'full' : count > 0 ? 'part' : 'none')

export default function Calendar({ days }) {
  const done = days.reduce((sum, n) => sum + n, 0)
  const percent = days.length ? Math.round((done / (days.length * 5)) * 100) : 0

  return (
    <>
      <Grid role="img" aria-label={`Oxirgi ${days.length} kunda ${percent}% bajarilgan`}>
        {days.map((count, i) => (
          <Tooltip key={i} title={`${i === days.length - 1 ? 'Bugun' : `${days.length - 1 - i} kun oldin`}: ${count} / 5`}>
            <Swatch data-kind={kind(count)} data-today={i === days.length - 1}>{count}</Swatch>
          </Tooltip>
        ))}
      </Grid>
      <Legend>
        <span><Swatch data-kind="full" /> to'liq</span>
        <span><Swatch data-kind="part" /> chala</span>
        <span><Swatch data-kind="none" /> bo'sh kun</span>
        <strong>{percent}% bajarilgan</strong>
      </Legend>
    </>
  )
}
