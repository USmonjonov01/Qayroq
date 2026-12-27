import { formatTime, typeLabel } from '../taskMeta'
import { Edge, Segment } from './style'

export default function Blade({ tasks, onOpen }) {
  return (
    <Edge>
      {tasks.map((task) => {
        const done = task.status === 'done'
        return (
          <Segment key={task.id} $done={done} onClick={() => onOpen(task)}>
            <span>{typeLabel[task.type]}</span>
            <strong>{task.title}</strong>
            {done ? (
              <span>Bajarildi, {formatTime(task.spent)}. Natijani ko'rish</span>
            ) : (
              <span>
                {task.minutes} daqiqa, {task.level}
                <br />
                <em>{task.attemptsCount>0?'Qayta urinish':'Boshlash'}</em>
              </span>
            )}
          </Segment>
        )
      })}
    </Edge>
  )
}
