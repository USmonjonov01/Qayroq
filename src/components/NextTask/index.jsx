import { Button } from 'antd'
import { typeLabel } from '../taskMeta'
import { Block, Facts } from './style'

// Sahifaning asosiy savoli: hozir nima qilaman?
export default function NextTask({ task, onOpen }) {
  return (
    <Block $type={task.type}>
      <p>Navbatdagi topshiriq</p>
      <h2>{task.title}</h2>
      <Facts>
        <li>{typeLabel[task.type]}</li>
        <li>{task.level}</li>
        <li>{task.minutes} daqiqa</li>
        {task.focus && <li>Zaif joy ustida</li>}
      </Facts>
      <Button size="large" onClick={() => onOpen(task)}>{task.attemptsCount > 0 ? 'Qayta urinish' : 'Boshlash'}</Button>
    </Block>
  )
}
