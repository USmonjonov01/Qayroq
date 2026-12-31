import Panel from '../Panel'
import { Topics } from './style'

// Bugungi topshiriqlar qaysi mavzulardan ekanini ko'rsatadi.
export default function TopicList({ tasks }) {
  const topics = [...new Map(tasks.filter((task) => task.lesson).map((task) => [task.lesson.title, task.lesson])).values()]
  if (!topics.length) return null

  return (
    <Panel title="Bugungi mavzular">
      <Topics>
        {topics.map((topic) => (
          <li key={topic.title}>
            <b>{topic.title}</b>
            <small>{topic.number}-mavzu, jami {topic.total} ta</small>
          </li>
        ))}
      </Topics>
    </Panel>
  )
}
