import { formatTime, typeLabel } from '../taskMeta'
import { Edge, Segment } from './style'

export default function Blade({ tasks, onOpen }) {
  return (
    <Edge>
      {tasks.map((task) => {
        const done = task.status === 'done'
        return (
          <Segment key={task.id} $done={done} disabled={done} onClick={() => onOpen(task)}>
            <span>{typeLabel[task.type]}</span>
            <strong>{task.title}</strong>
            {done ? (
              <span>Bajarildi, {formatTime(task.spent)}</span>
            ) : (
              <span>
                {task.minutes} daqiqa, {task.level}
                <br />
                <em>Boshlash</em>
              </span>
            )}
          </Segment>
        )
      })}
    </Edge>
  )
}
