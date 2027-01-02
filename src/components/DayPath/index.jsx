import { formatTime, typeLabel } from '../taskMeta'
import { List, Step } from './style'

// Kunning topshiriqlari tartib bilan.
export default function DayPath({ tasks, currentId, onOpen }) {
  return (
    <List>
      {tasks.map((task, index) => {
        const done = task.status === 'done'
        return (
          <li key={task.id}>
            <Step type="button" $type={task.type} $done={done} aria-current={task.id === currentId ? 'step' : undefined} onClick={() => onOpen(task)}>
              <b>{done ? '✓' : index + 1}</b>
              <span>
                <strong>{task.title}</strong>
                <small>{typeLabel[task.type]}, {task.level}{task.focus ? ', zaif joy ustida' : ''}</small>
              </span>
              <em>{done ? formatTime(task.spent ?? 0) : `${task.minutes} daqiqa`}</em>
            </Step>
          </li>
        )
      })}
    </List>
  )
}
