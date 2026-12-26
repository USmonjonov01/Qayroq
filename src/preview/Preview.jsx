// VAQTINCHALIK: UI'ni ko'rish uchun. Router arxitekturasi sizniki,
// uni yozganingizda bu papkani va mock/ ni o'chiring.
import { BrowserRouter, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../components/Header'
import * as mock from '../mock/data'
import HomePage from '../pages/HomePage'
import ProfilePage from '../pages/ProfilePage'
import ResultPage from '../pages/ResultPage'
import StatsPage from '../pages/StatsPage'
import TaskPage from '../pages/TaskPage'

const allTasks = [...mock.todayTasks, ...mock.unfinished]

function Home() {
  const navigate = useNavigate()
  return (
    <HomePage
      tasks={mock.todayTasks}
      unfinished={mock.unfinished}
      verdict={mock.verdict}
      onOpenTask={(task) => navigate(`/tasks/${task.id}`)}
    />
  )
}

function Task() {
  const { id } = useParams()
  const navigate = useNavigate()
  const task = allTasks.find((t) => t.id === id)
  if (!task) return <p>Topshiriq topilmadi.</p>
  return <TaskPage key={task.id} task={task} onSubmit={(attempt) => navigate(`/tasks/${task.id}/result`, { state: attempt })} />
}

function Result() {
  const { id } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const task = allTasks.find((t) => t.id === id)
  if (!task || !state) return <p>Natija topilmadi.</p>
  return <ResultPage task={task} attempt={state} result={mock.result} onAnswer={() => {}} onClose={() => navigate('/')} />
}

export default function Preview() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/tasks/:id" element={<Task />} />
          <Route path="/tasks/:id/result" element={<Result />} />
          <Route path="/stats" element={<StatsPage stats={mock.stats} history={mock.history} speed={mock.speed} verdictHistory={mock.verdictHistory} />} />
          <Route path="/profile" element={<ProfilePage profile={mock.profile} stamps={mock.stamps} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
