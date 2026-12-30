import { Empty, List } from './style'

export default function VerdictLog({ items }) {
  if (!items.length) return <Empty>Birinchi xulosa kun oxirida chiqadi.</Empty>

  return (
    <List>
      {items.map((item) => (
        <li key={item.date}>
          <time>{item.date}</time>
          <p>{item.text}</p>
        </li>
      ))}
    </List>
  )
}
