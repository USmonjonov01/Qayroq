import { Button } from 'antd'
import { typeLabel } from '../taskMeta'
import { List, Row } from './style'

export default function TaskList({ tasks, onOpen }) {
  if (!tasks.length) return <p>Qarz yo'q. Shunday qoling.</p>

  return (
    <List>
      {tasks.map((task) => (
        <Row key={task.id}>
          <div>
            <div>{task.title}</div>
            <small>
              {typeLabel[task.type]}, {task.minutes} daqiqa
            </small>
          </div>
          <Button type="primary" onClick={() => onOpen(task)}>Qarzni yopish</Button>
        </Row>
      ))}
    </List>
  )
}
