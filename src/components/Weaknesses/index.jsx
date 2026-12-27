import { typeLabel } from '../taskMeta'
import { List } from './style'

export default function Weaknesses({ items = [] }) {
  if (!items.length) return <p>Hali ma'lumot yo'q. Xato va ishoralar yig'ilgach shu yerda ko'rinadi.</p>

  return (
    <List>
      {items.map((item) => (
        <li key={item.topic}>
          <strong>{item.topic}</strong> ({typeLabel[item.type]})
          <small>
            Yiqilgan urinish: {item.failed}. Ishora: {item.hints}. Yuzaki izoh: {item.shallow}.
          </small>
          {item.notes.map((note) => (
            <div key={note}>{note}</div>
          ))}
        </li>
      ))}
    </List>
  )
}
