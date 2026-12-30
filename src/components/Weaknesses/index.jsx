import { typeLabel } from '../taskMeta'
import { Bar, Empty, List } from './style'

// Server bilan bir xil vazn: yiqilish ikki barobar og'ir.
const weight = (item) => item.failed * 2 + item.hints + item.shallow

export default function Weaknesses({ items = [] }) {
  if (!items.length) return <Empty>Hali ma'lumot yo'q. Xato va ishoralar yig'ilgach shu yerda ko'rinadi.</Empty>
  const top = Math.max(1, ...items.map(weight))

  return (
    <List>
      {items.map((item) => (
        <li key={item.topic}>
          <header><strong>{item.topic}</strong><span>{typeLabel[item.type]}</span></header>
          <Bar $type={item.type} $part={weight(item) / top} />
          <small>Yiqilgan urinish: {item.failed}. Ishora: {item.hints}. Yuzaki izoh: {item.shallow}.</small>
          {item.notes.map((note) => <p key={note}>{note}</p>)}
        </li>
      ))}
    </List>
  )
}
