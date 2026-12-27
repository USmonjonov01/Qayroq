import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, Button, Card, Input, Spin, Typography } from 'antd'
import { BrowserRouter, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../components/Header'
import { createApi, getApiError, login } from '../services/api'
import HomePage from '../pages/HomePage'
import ProfilePage from '../pages/ProfilePage'
import ResultPage from '../pages/ResultPage'
import StatsPage from '../pages/StatsPage'
import TaskPage from '../pages/TaskPage'
const { Title, Paragraph } = Typography

function LoginGate({ onLogin }) {
  const [username,setUsername]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState(''),[loading,setLoading]=useState(false)
  const submit=async()=>{setLoading(true);setError('');try{const session=await login({username,password});onLogin(session.token)}catch(err){setError(getApiError(err))}finally{setLoading(false)}}
  return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:24}}><Card style={{width:'min(100%,420px)'}}><Title level={2}>Qayroq</Title><Paragraph>Administrator hisobingiz bilan tizimga kiring.</Paragraph><Input value={username} onChange={(e)=>setUsername(e.target.value)} onPressEnter={submit} placeholder="Username" autoComplete="username"/><Input.Password style={{marginTop:12}} value={password} onChange={(e)=>setPassword(e.target.value)} onPressEnter={submit} placeholder="Parol" autoComplete="current-password"/>{error&&<Alert style={{marginTop:12}} type="error" showIcon message={error}/>}<Button block type="primary" style={{marginTop:16}} loading={loading} disabled={!username.trim()||!password} onClick={submit}>Tizimga kirish</Button></Card></main>
}
function PageState({error,retry}) {
  if(error)return <Alert type="error" showIcon message="Ma’lumotni yuklab bo‘lmadi" description={error} action={<Button size="small" onClick={retry}>Qayta urinish</Button>}/>
  return <div style={{display:'grid',placeItems:'center',minHeight:220}}><Spin size="large"/></div>
}
function Home({api}) {
  const navigate=useNavigate(),[data,setData]=useState(null),[error,setError]=useState(''),[generatingTests,setGeneratingTests]=useState(false)
  const load=useCallback(()=>api.get('/api/today').then(({data:value})=>{setData(value);setError('')}).catch((err)=>setError(getApiError(err))),[api])
  useEffect(()=>{load()},[load])
  // Bugungi to'plam yaratilayotganda sahifa o'zi yangilanib turadi.
  useEffect(()=>{
    if(!data?.generating)return undefined
    const timer=setTimeout(load,8000)
    return()=>clearTimeout(timer)
  },[data,load])
  const generateToday=async()=>{setError('');try{await api.post('/api/today/generate');await load()}catch(err){setError(getApiError(err))}}
  const generateTestSet=async()=>{setGeneratingTests(true);setError('');try{await api.post('/api/test-set');await load()}catch(err){setError(getApiError(err))}finally{setGeneratingTests(false)}}
  if(!data)return <PageState error={error} retry={load}/>
  return <><HomePage tasks={data.tasks} testTasks={data.testTasks||[]} unfinished={data.unfinished} verdict={data.verdict} generating={data.generating} generationError={data.generationError} onGenerateToday={generateToday} generatingTests={generatingTests} onGenerateTestSet={generateTestSet} onOpenTask={(task)=>navigate(task.status==='done'?`/tasks/${task.id}/result`:`/tasks/${task.id}`)}/>{error&&<Alert style={{marginTop:16}} type="error" showIcon message={error}/>}</>
}
function Task({api}) {
  const {id}=useParams(),navigate=useNavigate(),[data,setData]=useState(null),[error,setError]=useState(''),[submitting,setSubmitting]=useState(false),[hint,setHint]=useState(null),[hintLoading,setHintLoading]=useState(false)
  const busy=useRef(false)
  const load=useCallback(()=>api.get(`/api/tasks/${id}`).then(async({data:task})=>{
    const {data:timer}=await api.post(`/api/tasks/${id}/start`)
    setData({task,initialSeconds:timer.seconds,hintsLeft:timer.hintsLeft})
  }).catch((err)=>setError(getApiError(err))),[api,id])
  useEffect(()=>{load()},[load])
  useEffect(()=>{
    let active=true
    const pause=()=>{if(active)api.post(`/api/tasks/${id}/pause`).catch(()=>{})}
    const resume=()=>{if(active)api.post(`/api/tasks/${id}/start`).catch(()=>{})}
    const onVisibility=()=>{if(document.visibilityState==='hidden')pause();else resume()}
    document.addEventListener('visibilitychange',onVisibility)
    const onPageHide=()=>pause()
    const onPageShow=()=>resume()
    window.addEventListener('pagehide',onPageHide)
    window.addEventListener('pageshow',onPageShow)
    // Signal: to'xtasa, server vaqtni hisoblashni ham to'xtatadi.
    const beat=setInterval(()=>{if(document.visibilityState==='visible'&&!busy.current)resume()},15000)
    return()=>{
      active=false
      clearInterval(beat)
      document.removeEventListener('visibilitychange',onVisibility)
      window.removeEventListener('pagehide',onPageHide)
      window.removeEventListener('pageshow',onPageShow)
      const authorization=api.defaults.headers.common?.Authorization||api.defaults.headers.Authorization
      fetch(`${api.defaults.baseURL||''}/api/tasks/${id}/pause`,{method:'POST',headers:authorization?{Authorization:authorization}:{},keepalive:true}).catch(()=>{})
    }
  },[api,id])
  const requestHint=async(answer)=>{
    setHintLoading(true);setError('')
    try{
      const {data:value}=await api.post(`/api/tasks/${id}/hint`,{answer})
      setHint(value)
      // Oldingi ishoralar ham ekranda qoladi.
      setData((prev)=>({...prev,task:{...prev.task,hints:[...(prev.task.hints??[]),value]}}))
    }
    catch(err){setError(getApiError(err))}
    finally{setHintLoading(false)}
  }
  const submit=async({answer,leaves,pastes})=>{
    busy.current=true;setSubmitting(true);setError('')
    try{await api.post(`/api/tasks/${id}/submit`,{answer,leaves,pastes});navigate(`/tasks/${id}/result`)}
    catch(err){setError(getApiError(err))}finally{busy.current=false;setSubmitting(false)}
  }
  if(!data||data.task.id!==id)return <PageState error={error} retry={load}/>
  return <>{error&&<Alert style={{marginBottom:16}} type="error" showIcon message={error}/>}<TaskPage key={id} task={data.task} initialSeconds={data.initialSeconds} submitting={submitting} onSubmit={submit} onHint={requestHint} hint={hint} hintLoading={hintLoading} hintsLeft={hint?.left??data.hintsLeft} onStop={()=>navigate('/')}/></>
}
function Result({api}) {
  const {id}=useParams(),navigate=useNavigate(),[data,setData]=useState(null),[error,setError]=useState(''),[sending,setSending]=useState(false)
  const load=useCallback(()=>api.get(`/api/tasks/${id}/result`).then(({data:value})=>{setData(value);setError('')}).catch((err)=>setError(getApiError(err))),[api,id])
  useEffect(()=>{load()},[load])
  const displayedData=data?.task.id===id?data:null
  const sendExplanation=async(explanation,attemptId)=>{
    setSending(true)
    try{await api.post(`/api/tasks/${id}/explanation`,{attemptId,explanation});await load()}
    finally{setSending(false)}
  }
  if(!displayedData)return <PageState error={error} retry={load}/>
  return <>{error&&<Alert style={{marginBottom:16}} type="error" showIcon message={error}/>}<ResultPage task={displayedData.task} attempt={displayedData.attempt} attempts={displayedData.attempts||[]} result={displayedData.result} onAnswer={sendExplanation} sending={sending} onRetry={()=>navigate(`/tasks/${id}`)} onClose={()=>navigate('/')}/></>
}
function Stats({api}) {
  const [data,setData]=useState(null),[error,setError]=useState('')
  const load=useCallback(()=>api.get('/api/stats').then(({data:value})=>{setData(value);setError('')}).catch((err)=>setError(getApiError(err))),[api])
  useEffect(()=>{load()},[load])
  if(!data)return <PageState error={error} retry={load}/>
  return <StatsPage {...data}/>
}
function Profile({api,onTokenChange}) {
  const [data,setData]=useState(null),[error,setError]=useState('')
  const load=useCallback(()=>Promise.all([api.get('/api/profile'),api.get('/api/auth/me')]).then(([p,a])=>{setData({...p.data,admin:a.data.admin});setError('')}).catch((err)=>setError(getApiError(err))),[api])
  useEffect(()=>{load()},[load])
  if(!data)return <PageState error={error} retry={load}/>
  return <ProfilePage profile={data.profile} stamps={data.stamps} username={data.admin.username} onUpdate={async(values)=>{const {data:session}=await api.patch('/api/auth/profile',values);onTokenChange(session.token);return session.admin}}/>
}
function ConnectedApp({api,onLogout,onTokenChange}) {
  return <BrowserRouter><Routes><Route element={<AppLayout onLogout={onLogout}/>}><Route path="/" element={<Home api={api}/>}/><Route path="/tasks/:id" element={<Task api={api}/>}/><Route path="/tasks/:id/result" element={<Result api={api}/>}/><Route path="/stats" element={<Stats api={api}/>}/><Route path="/profile" element={<Profile api={api} onTokenChange={onTokenChange}/>}/></Route></Routes></BrowserRouter>
}
export default function Preview() {
  const [token,setToken]=useState(()=>sessionStorage.getItem('qayroq_session')||''),[checking,setChecking]=useState(Boolean(sessionStorage.getItem('qayroq_session')))
  const api=useMemo(()=>token?createApi(token):null,[token])
  useEffect(()=>{if(!api)return;api.get('/api/auth/me').catch(()=>{sessionStorage.removeItem('qayroq_session');setToken('')}).finally(()=>setChecking(false))},[api])
  const saveToken=(value)=>{sessionStorage.setItem('qayroq_session',value);setToken(value)}
  const logout=async()=>{try{await api.post('/api/auth/logout')}finally{sessionStorage.removeItem('qayroq_session');setToken('')}}
  if(checking)return <PageState/>
  if(!token)return <LoginGate onLogin={saveToken}/>
  return <ConnectedApp api={api} onLogout={logout} onTokenChange={saveToken}/>
}
