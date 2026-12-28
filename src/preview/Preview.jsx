import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, Button, Card, Input, Spin, Typography } from 'antd'
import { BrowserRouter, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../components/Header'
import { createApi, getApiError, login } from '../services/api'
import HomePage from '../pages/HomePage'
import ProfilePage from '../pages/ProfilePage'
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
  const navigate=useNavigate(),[data,setData]=useState(null),[error,setError]=useState('')
  const load=useCallback(()=>api.get('/api/today').then(({data:value})=>{setData(value);setError('')}).catch((err)=>setError(getApiError(err))),[api])
  useEffect(()=>{load()},[load])
  // Topshiriqlar yoki kun xulosasi tayyorlanayotganda sahifa o'zi yangilanib turadi.
  useEffect(()=>{
    if(!data?.generating&&!data?.verdict.pending)return undefined
    const timer=setTimeout(load,8000)
    return()=>clearTimeout(timer)
  },[data,load])
  const generateToday=async()=>{setError('');try{await api.post('/api/today/generate');await load()}catch(err){setError(getApiError(err))}}
  if(!data)return <PageState error={error} retry={load}/>
  return <><HomePage tasks={data.tasks} unfinished={data.unfinished} verdict={data.verdict} generating={data.generating} generationError={data.generationError} onGenerateToday={generateToday} onOpenTask={(task)=>navigate(`/tasks/${task.id}`)}/>{error&&<Alert style={{marginTop:16}} type="error" showIcon message={error}/>}</>
}
function Task({api}) {
  const {id}=useParams(),navigate=useNavigate(),[data,setData]=useState(null),[error,setError]=useState(''),[submitting,setSubmitting]=useState(false),[hint,setHint]=useState(null),[hintLoading,setHintLoading]=useState(false)
  // live: vaqt hisoblanayotgan payt. Javob topshirilgach signal ham yuborilmaydi.
  const live=useRef(false)
  const load=useCallback(()=>api.get(`/api/tasks/${id}`).then(async({data:task})=>{
    const solving=task.status!=='done'
    const outcome=task.attemptsCount>0?(await api.get(`/api/tasks/${id}/result`)).data:null
    const timer=solving?(await api.post(`/api/tasks/${id}/start`)).data:null
    live.current=solving
    setData({task,solving,outcome,initialSeconds:timer?.seconds??0,hintsLeft:timer?.hintsLeft,round:0})
    setError('')
  }).catch((err)=>setError(getApiError(err))),[api,id])
  useEffect(()=>{load()},[load])
  useEffect(()=>{
    const pause=()=>{if(live.current)api.post(`/api/tasks/${id}/pause`).catch(()=>{})}
    const resume=()=>{if(live.current)api.post(`/api/tasks/${id}/start`).catch(()=>{})}
    const onVisibility=()=>{if(document.visibilityState==='hidden')pause();else resume()}
    document.addEventListener('visibilitychange',onVisibility)
    window.addEventListener('pagehide',pause)
    window.addEventListener('pageshow',resume)
    // Signal: to'xtasa, server vaqtni hisoblashni ham to'xtatadi.
    const beat=setInterval(()=>{if(document.visibilityState==='visible')resume()},15000)
    return()=>{
      clearInterval(beat)
      document.removeEventListener('visibilitychange',onVisibility)
      window.removeEventListener('pagehide',pause)
      window.removeEventListener('pageshow',resume)
      if(!live.current)return
      live.current=false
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
    live.current=false;setSubmitting(true);setError('')
    try{
      const {data:outcome}=await api.post(`/api/tasks/${id}/submit`,{answer,leaves,pastes})
      setData((prev)=>({...prev,task:outcome.task,outcome,solving:false}))
    }catch(err){live.current=true;setError(getApiError(err))}
    finally{setSubmitting(false)}
  }
  const retry=async()=>{
    setError('')
    try{
      const {data:timer}=await api.post(`/api/tasks/${id}/start`)
      live.current=true;setHint(null)
      setData((prev)=>({...prev,solving:true,initialSeconds:timer.seconds,hintsLeft:timer.hintsLeft,round:prev.round+1,task:{...prev.task,hints:[]}}))
    }catch(err){setError(getApiError(err))}
  }
  const explain=async(explanation,attemptId)=>{
    try{await api.post(`/api/tasks/${id}/explanation`,{attemptId,explanation})}
    finally{const {data:outcome}=await api.get(`/api/tasks/${id}/result`);setData((prev)=>({...prev,outcome}))}
  }
  const analyze=async(attemptId)=>{
    const {data:outcome}=await api.post(`/api/tasks/${id}/analysis`,{attemptId})
    setData((prev)=>({...prev,outcome}))
  }
  if(!data||data.task.id!==id)return <PageState error={error} retry={load}/>
  return <>{error&&<Alert style={{marginBottom:16}} type="error" showIcon message={error}/>}<TaskPage key={`${id}:${data.round}`} task={data.task} solving={data.solving} outcome={data.outcome} initialSeconds={data.initialSeconds} submitting={submitting} onSubmit={submit} onHint={requestHint} hint={hint} hintLoading={hintLoading} hintsLeft={hint?.left??data.hintsLeft} onExplain={explain} onAnalyze={analyze} onRetry={retry} onStop={()=>navigate('/')}/></>
}
// Eski /result havolalari topshiriq sahifasiga o'tadi.
function OldResult() {
  const {id}=useParams()
  return <Navigate to={`/tasks/${id}`} replace/>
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
  return <BrowserRouter><Routes><Route element={<AppLayout onLogout={onLogout}/>}><Route path="/" element={<Home api={api}/>}/><Route path="/tasks/:id" element={<Task api={api}/>}/><Route path="/tasks/:id/result" element={<OldResult/>}/><Route path="/stats" element={<Stats api={api}/>}/><Route path="/profile" element={<Profile api={api} onTokenChange={onTokenChange}/>}/></Route></Routes></BrowserRouter>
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
