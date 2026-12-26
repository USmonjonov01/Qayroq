import { useCallback, useEffect, useMemo, useState } from 'react'
import { Alert, Button, Card, Input, Spin, Typography } from 'antd'
import { BrowserRouter, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../components/Header'
import { createApi, getApiError } from '../services/api'
import HomePage from '../pages/HomePage'
import ProfilePage from '../pages/ProfilePage'
import ResultPage from '../pages/ResultPage'
import StatsPage from '../pages/StatsPage'
import TaskPage from '../pages/TaskPage'

const { Title, Paragraph } = Typography

function ApiKeyGate({ onConnect }) {
  const [key, setKey] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const connect = async () => {
    if (!key.trim()) return
    setLoading(true)
    setError('')
    try {
      const api = createApi(key.trim())
      await api.get('/api/ping')
      sessionStorage.setItem('qayroq_access_key', key.trim())
      onConnect(key.trim())
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
      <Card style={{ width: 'min(100%, 420px)' }}>
        <Title level={2}>Qayroq</Title>
        <Paragraph>Backend bilan ulanish uchun APP_ACCESS_KEY kalitini kiriting. Kalit faqat shu brauzer sessiyasida saqlanadi.</Paragraph>
        <Input.Password
          value={key}
          onChange={(event) => setKey(event.target.value)}
          onPressEnter={connect}
          placeholder="APP_ACCESS_KEY"
          autoComplete="current-password"
        />
        {error && <Alert style={{ marginTop: 12 }} type="error" showIcon message={error} />}
        <Button block type="primary" style={{ marginTop: 16 }} loading={loading} disabled={!key.trim()} onClick={connect}>
          Backendga ulanish
        </Button>
      </Card>
    </main>
  )
}

function PageState({ error, retry }) {
  if (error) return <Alert type="error" showIcon message="Ma’lumotni yuklab bo‘lmadi" description={error} action={<Button size="small" onClick={retry}>Qayta urinish</Button>} />
  return <div style={{ display: 'grid', placeItems: 'center', minHeight: 220 }}><Spin size="large" /></div>
}

function Home({ api }) {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const load = useCallback(() => api.get('/api/today').then(({ data: value }) => { setData(value); setError('') }).catch((err) => setError(getApiError(err))), [api])
  useEffect(() => { load() }, [load])
  if (!data) return <PageState error={error} retry={load} />
  return <HomePage tasks={data.tasks} unfinished={data.unfinished} verdict={data.verdict} onOpenTask={(task) => navigate(`/tasks/${task.id}`)} />
}

function Task({ api }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const load = useCallback(() => {
    setData(null)
    setError('')
    api.get(`/api/tasks/${id}`)
      .then(async ({ data: task }) => {
        const { data: timer } = await api.post(`/api/tasks/${id}/start`)
        setData({ task, initialSeconds: timer.seconds })
      })
      .catch((err) => setError(getApiError(err)))
  }, [api, id])
  useEffect(() => { load() }, [load])

  const submit = async ({ answer, leaves, pastes }) => {
    setSubmitting(true)
    setError('')
    try {
      const { data: result } = await api.post(`/api/tasks/${id}/submit`, { answer, leaves, pastes })
      navigate(`/tasks/${id}/result`, { state: result })
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setSubmitting(false)
    }
  }

  if (!data) return <PageState error={error} retry={load} />
  return <>
    {error && <Alert style={{ marginBottom: 16 }} type="error" showIcon message={error} />}
    <TaskPage key={id} task={data.task} initialSeconds={data.initialSeconds} submitting={submitting} onSubmit={submit} />
  </>
}

function Result({ api }) {
  const { id } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const load = useCallback(() => api.get(`/api/tasks/${id}/result`)
    .then(({ data: value }) => { setData(value); setError('') })
    .catch((err) => setError(getApiError(err))), [api, id])
  useEffect(() => {
    if (state) {
      setData(state)
      setError('')
    } else {
      load()
    }
  }, [load, state])

  const sendExplanation = async (explanation) => {
    setSending(true)
    try {
      await api.post(`/api/tasks/${id}/explanation`, { explanation })
    } finally {
      setSending(false)
    }
  }

  if (!data) return <PageState error={error} retry={load} />
  return <>
    {error && <Alert style={{ marginBottom: 16 }} type="error" showIcon message={error} />}
    <ResultPage task={data.task} attempt={data.attempt} result={data.result} onAnswer={sendExplanation} sending={sending} onClose={() => navigate('/')} />
  </>
}

function Stats({ api }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const load = useCallback(() => api.get('/api/stats').then(({ data: value }) => { setData(value); setError('') }).catch((err) => setError(getApiError(err))), [api])
  useEffect(() => { load() }, [load])
  if (!data) return <PageState error={error} retry={load} />
  return <StatsPage {...data} />
}

function Profile({ api }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const load = useCallback(() => api.get('/api/profile').then(({ data: value }) => { setData(value); setError('') }).catch((err) => setError(getApiError(err))), [api])
  useEffect(() => { load() }, [load])
  if (!data) return <PageState error={error} retry={load} />
  return <ProfilePage profile={data.profile} stamps={data.stamps} />
}

function ConnectedApp({ api }) {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home api={api} />} />
          <Route path="/tasks/:id" element={<Task api={api} />} />
          <Route path="/tasks/:id/result" element={<Result api={api} />} />
          <Route path="/stats" element={<Stats api={api} />} />
          <Route path="/profile" element={<Profile api={api} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default function Preview() {
  const [accessKey, setAccessKey] = useState(() => sessionStorage.getItem('qayroq_access_key') || '')
  const api = useMemo(() => accessKey ? createApi(accessKey) : null, [accessKey])
  if (!accessKey) return <ApiKeyGate onConnect={setAccessKey} />
  return <ConnectedApp api={api} />
}
