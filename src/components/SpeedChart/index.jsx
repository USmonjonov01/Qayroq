import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { colors } from '../../theme'

export default function SpeedChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ left: -28, right: 8 }}>
        <XAxis dataKey="week" stroke={colors.muted} fontSize={12} />
        <YAxis stroke={colors.muted} fontSize={12} />
        <Tooltip contentStyle={{ background: colors.bg, border: `1px solid ${colors.border}` }} />
        <Area dataKey="minutes" name="Daqiqa" stroke={colors.muted} strokeWidth={3} fill={colors.muted} fillOpacity={0.15} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
