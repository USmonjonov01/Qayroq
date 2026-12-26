import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts'
import { colors } from '../../theme'
import { typeLabel } from '../taskMeta'

export default function SkillRadar({ levels }) {
  const data = levels.map((item) => ({ skill: typeLabel[item.type], percent: item.percent }))

  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} outerRadius="70%">
        <PolarGrid stroke={colors.border} />
        <PolarAngleAxis dataKey="skill" tick={{ fill: colors.text, fontSize: 12 }} />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Radar dataKey="percent" name="Foiz" stroke={colors.muted} strokeWidth={2} fill={colors.muted} fillOpacity={0.3} />
        <Tooltip contentStyle={{ background: colors.bg, border: `1px solid ${colors.border}` }} />
      </RadarChart>
    </ResponsiveContainer>
  )
}
