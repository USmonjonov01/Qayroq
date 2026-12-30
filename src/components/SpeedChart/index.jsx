import { Bar, BarChart, LabelList, ResponsiveContainer, XAxis } from 'recharts'
import { colors } from '../../theme'
import { Empty } from './style'

export default function SpeedChart({ data }) {
  if (!data.length) return <Empty>Birinchi yechilgan topshiriqdan keyin ko'rinadi.</Empty>

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 24, left: 0, right: 0 }}>
        <XAxis dataKey="week" stroke={colors.muted} fontSize={12} tickLine={false} />
        <Bar dataKey="minutes" name="Daqiqa" fill={colors.text} radius={[8, 8, 0, 0]} maxBarSize={48} isAnimationActive={false}>
          <LabelList dataKey="minutes" position="top" fill={colors.text} fontSize={13} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
