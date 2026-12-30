import { typeLabel } from '../taskMeta'
import { List, Track } from './style'

export default function Levels({ items }) {
  return (
    <List>
      {items.map((item) => (
        <li key={item.type}>
          <header><strong>{typeLabel[item.type]}</strong><span>{item.level}</span></header>
          <Track $type={item.type} $part={item.percent} role="progressbar" aria-label={typeLabel[item.type]} aria-valuenow={item.percent} aria-valuemin={0} aria-valuemax={100} />
          <small>Keyingi darajagacha {100 - item.percent}%</small>
        </li>
      ))}
    </List>
  )
}
