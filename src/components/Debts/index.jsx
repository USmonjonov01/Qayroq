import { useState } from 'react'
import { Button } from 'antd'
import { typeLabel } from '../taskMeta'
import { Empty, List, Row } from './style'

const SHORT = 4

export default function Debts({ tasks, onOpen }) {
  const [all, setAll] = useState(false)
  if (!tasks.length) return <Empty>Qarz yo'q. Shunday qoling.</Empty>

  return (
    <>
      <List>
        {(all ? tasks : tasks.slice(0, SHORT)).map((task) => (
          <Row key={task.id} $type={task.type}>
            <div>
              <strong>{task.title}</strong>
              <small>{typeLabel[task.type]}, {task.minutes} daqiqa</small>
            </div>
            <Button onClick={() => onOpen(task)}>Yopish</Button>
          </Row>
        ))}
      </List>
      {tasks.length > SHORT && <Button type="link" onClick={() => setAll(!all)}>{all ? 'Qisqartirish' : `Yana ${tasks.length - SHORT} tasini ko'rsatish`}</Button>}
    </>
  )
}
