import { List, Stamp } from './style'

export default function Stamps({ items }) {
  return (
    <List>
      {items.map((item) => (
        <Stamp key={item.title} $earned={item.earned}>
          <strong>{item.title}</strong>
          <span>{item.earned ? 'Olingan: ' : 'Qulflangan: '}{item.rule}</span>
        </Stamp>
      ))}
    </List>
  )
}
