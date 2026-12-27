import { useState } from 'react'
import { Button, Input, Tag } from 'antd'
import { Stack } from '../../components/layout'
import Panel from '../../components/Panel'
import { formatTime } from '../../components/taskMeta'
import { Actions, Meta, Reply, Tests, Text, Title } from './style'

export default function ResultPage({task,attempt,attempts=[],result,onAnswer,sending=false,onRetry,onClose}) {
  const [answer,setAnswer]=useState(attempt.explanation||''),[blocked,setBlocked]=useState(false),[sendError,setSendError]=useState('')
  const passedCount=result.tests.filter((test)=>test.passed).length
  const passed=Boolean(result.passed)&&passedCount===result.tests.length
  const overtime=attempt.seconds>task.minutes*60
  const blockPaste=(event)=>{event.preventDefault();setBlocked(true)}
  const send=async()=>{setSendError('');try{await onAnswer(answer.trim(),attempt.id)}catch(error){setSendError(error.response?.status===502?"Izohingiz saqlandi, lekin AI javob bermadi. Birozdan keyin qayta yuboring.":error.response?.data?.error||error.message||"Izohni yuborib bo'lmadi.")}}
  return <Stack>
    <header><Title $passed={passed}>{passed?"Testlardan o'tdi":"Testlardan o'tmadi"}</Title><Meta>{task.title}. Urinish #{attempts.length||1}. Vaqt: {formatTime(attempt.seconds)} / {formatTime(task.minutes*60)}{overtime?' (limitdan oshdi)':''}. Paste: {attempt.pastes}. Sahifadan chiqish: {attempt.leaves}.</Meta></header>
    <Panel title={`Testlar: ${passedCount} / ${result.tests.length}`}><Tests>{result.tests.map((test,index)=><li key={`${test.name}-${index}`} data-failed={!test.passed}>{test.name}<small>{test.passed?"O'tdi":"Yiqildi"}{test.hidden&&', yashirin test'}</small></li>)}</Tests></Panel>
    <Panel title="Kod sifati bo'yicha AI izohi"><Text>{result.review}</Text></Panel>
    {result.hints?.length>0&&<Panel title="Yechim davomida berilgan ishoralar">{result.hints.map((item,index)=><div key={index} style={{padding:'8px 0'}}><Meta>{index+1}. {item.focus}</Meta><Text>{item.hint}</Text></div>)}</Panel>}
    {attempts.length>1&&<Panel title="Urinishlar tarixi">{attempts.map((item,index)=><details key={item.id} style={{padding:'8px 0'}}><summary style={{cursor:'pointer',display:'flex',justifyContent:'space-between',gap:12}}><span>#{attempts.length-index} · {formatTime(item.seconds)}</span><Tag color={item.passed?'success':'error'}>{item.passed?'Muvaffaqiyatli':'Xatoli'}</Tag></summary><Meta>Yuborilgan javob:</Meta><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{item.answer}</pre>{item.explanation&&<><Meta>Yechim izohi:</Meta><Text>{item.explanation}</Text></>}</details>)}</Panel>}
    {result.weakness&&<Panel title="Zaif joy"><Text>{result.weakness}</Text></Panel>}
    <Panel title={result.question||"Yechim izohi"}>
      {result.feedback?<><Meta>Sizning izohingiz</Meta><Text>{result.explanation}</Text><Reply $good={result.understood} role="status"><strong>{result.understood?'Tushungansiz.':'Hali yuzaki.'}</strong> {result.feedback}</Reply></>:<>
        <Input.TextArea value={answer} onChange={(e)=>setAnswer(e.target.value)} onPaste={blockPaste} onDrop={blockPaste} autoSize={{minRows:3}} placeholder="Nega aynan shu yechimni tanladingiz?" aria-label={result.question||"Yechim izohi"}/>
        {blocked&&<Meta role="alert">Paste ishlamaydi, qo'lda yozing.</Meta>}{sendError&&<Meta role="alert">{sendError}</Meta>}
        <Actions><Button type="primary" loading={sending} disabled={answer.trim().length<10||sending} onClick={send}>Izohni yuborish</Button></Actions>
      </>}
    </Panel>
    <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>{!passed&&<Button type="primary" onClick={onRetry}>Yana urinib ko'rish</Button>}<Button onClick={onClose}>Bosh sahifaga qaytish</Button></div>
  </Stack>
}
