import { useEffect, useRef, useState } from 'react'
import { Button, Tag } from 'antd'
import CodeEditor from '../../components/CodeEditor'
import MethodLab from '../../components/MethodLab'
import Panel from '../../components/Panel'
import ResultPanel from '../../components/ResultPanel'
import Runner from '../../components/Runner'
import { formatTime, typeLabel } from '../../components/taskMeta'
import useAttempt from '../../hooks/useAttempt'
import { setProtected } from '../../runner/guard'
import { Bar, Clock, Description, Stack } from './style'

export default function TaskPage({task,initialSeconds=0,solving=true,outcome=null,submitting=false,onExplain,onAnalyze,onRetry,onSubmit,onHint,hint,hintLoading=false,hintsLeft,onStop}) {
  const previous=task.lastAnswer??task.starter??''
  // Qoralama saqlanadi: sahifa yangilansa ham yozilgan kod yo'qolmaydi.
  const draftKey=`qayroq_draft_${task.id}`
  const [answer,setAnswer]=useState(()=>{try{return (solving&&localStorage.getItem(draftKey))||previous}catch{return previous}})
  useEffect(()=>{try{if(solving)localStorage.setItem(draftKey,answer);else localStorage.removeItem(draftKey)}catch{/* xotira yopiq */}},[answer,solving,draftKey])
  const isOutput=task.type==='output'
  // Backend "code" va "functionName" yubormasa, matndan ajratib olinadi.
  const outputCode=isOutput?(task.code??task.description.split('\n\n').slice(1).join('\n\n')):null
  useEffect(()=>{if(isOutput)setProtected(task.id,task.status==='done'?null:outputCode)},[isOutput,task.id,task.status,outputCode])
  const functionName=task.functionName??task.starter?.match(/(?:function\s+|(?:const|let)\s+)([A-Za-z_$][\w$]*)/)?.[1]
  const {seconds,leaves,pastes,countPaste}=useAttempt(initialSeconds,solving&&!submitting)
  // Topshirilgandan keyin natija shu sahifaning o'zida ochiladi.
  const resultRef=useRef(null)
  useEffect(()=>{if(!solving)resultRef.current?.scrollIntoView({behavior:'smooth',block:'start'})},[solving])
  const shown=solving?seconds:(outcome?.attempt.seconds??seconds)
  const unchanged=answer.trim()===previous.trim()
  const hints=[...(task.hints??[])]
  if(hint&&hint.count>hints.length)hints.push(hint)
  return <Stack>
    <Bar><Tag>{typeLabel[task.type]}</Tag><Tag>{task.level}</Tag>{task.attemptsCount>0&&<Tag color="blue">Urinishlar: {task.attemptsCount}</Tag>}{solving&&leaves>0&&<Tag color="warning">Sahifadan chiqish: {leaves}</Tag>}{solving&&pastes>0&&<Tag color="error">Paste urinishi: {pastes}</Tag>}<Clock $over={shown>task.minutes*60}>{formatTime(shown)} / {formatTime(task.minutes*60)}</Clock><Button onClick={onStop} disabled={submitting}>{solving?'Seansni tugatish':'Bosh sahifa'}</Button></Bar>
    <Panel title={task.title}><Description>{task.description}</Description></Panel>
    {task.examples?.length>0&&<Panel title="Namuna va kutilgan natija">
      {task.examples.map((example,index)=><div key={example.name||index} style={{marginBottom:12}}>
        <strong>{example.name||`Misol ${index+1}`}</strong>
        {example.input!==undefined&&<pre style={{whiteSpace:'pre-wrap'}}>Kirish: {JSON.stringify(example.input)}</pre>}
        <pre style={{whiteSpace:'pre-wrap'}}>Kutilgan chiqish: {typeof example.expected==='string'?example.expected:JSON.stringify(example.expected,null,2)}</pre>
      </div>)}
    </Panel>}
    {task.format&&<Panel title="Javobni qanday yozish kerak"><Description>{task.format}</Description></Panel>}
    <CodeEditor value={answer} onChange={setAnswer} onBlockedInput={countPaste} readOnly={!solving||submitting}/>
    {isOutput
      ? solving&&<MethodLab onBlockedInput={countPaste}/>
      : <Runner type={task.type} code={answer} functionName={functionName} examples={task.type==='react'?[]:task.examples}/>}
    {solving&&<div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
      <Button onClick={()=>onHint?.(answer)} loading={hintLoading} disabled={hintLoading||submitting||hintsLeft===0}>{hintsLeft===0?'Bugungi ishoralar tugadi':hintsLeft>0?`Ishora so'rash (${hintsLeft} ta qoldi)`:"Ishora so'rash"}</Button>
      <Button type="primary" size="large" disabled={!answer.trim()||(task.type!=='output'&&unchanged)||submitting} loading={submitting} onClick={()=>onSubmit({taskId:task.id,answer,leaves,pastes})}>Javobni topshirish</Button>
    </div>}
    {solving&&hints.length>0&&<Panel title="AI murabbiy ishoralari">{hints.map((item,index)=><div key={index} style={{marginBottom:12}}><Description>{index+1}. {item.hint}</Description><Tag>E'tibor beriladigan nuqta: {item.focus}</Tag></div>)}</Panel>}
    {outcome&&<div ref={resultRef}>
      {solving
        ? <details><summary style={{cursor:'pointer',marginBottom:12}}>Oldingi urinish natijasi</summary><ResultPanel key={outcome.attempt.id} {...outcome} onExplain={onExplain} onAnalyze={onAnalyze}/></details>
        : <ResultPanel key={outcome.attempt.id} {...outcome} onExplain={onExplain} onAnalyze={onAnalyze}/>}
    </div>}
    {!solving&&task.status!=='done'&&<div><Button type="primary" size="large" onClick={onRetry}>Yana urinib ko'rish</Button></div>}
  </Stack>
}
