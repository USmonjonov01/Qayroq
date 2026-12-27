import { useState } from 'react'
import { Button, Tag } from 'antd'
import CodeEditor from '../../components/CodeEditor'
import Panel from '../../components/Panel'
import { formatTime, typeLabel } from '../../components/taskMeta'
import useAttempt from '../../hooks/useAttempt'
import { Bar, Clock, Description, Stack } from './style'

export default function TaskPage({task,initialSeconds=0,submitting=false,onSubmit,onHint,hint,hintLoading=false,hintsLeft,onStop}) {
  const previous=task.lastAnswer??task.starter??''
  const [answer,setAnswer]=useState(previous)
  const {seconds,leaves,pastes,countPaste}=useAttempt(initialSeconds)
  const unchanged=answer.trim()===previous.trim()
  const hints=[...(task.hints??[])]
  if(hint&&hint.count>hints.length)hints.push(hint)
  return <Stack>
    <Bar><Tag>{typeLabel[task.type]}</Tag><Tag>{task.level}</Tag>{task.attemptsCount>0&&<Tag color="blue">Urinishlar: {task.attemptsCount}</Tag>}{leaves>0&&<Tag color="warning">Sahifadan chiqish: {leaves}</Tag>}{pastes>0&&<Tag color="error">Paste urinishi: {pastes}</Tag>}<Clock $over={seconds>task.minutes*60}>{formatTime(seconds)} / {formatTime(task.minutes*60)}</Clock><Button onClick={onStop} disabled={submitting}>Seansni tugatish</Button></Bar>
    <Panel title={task.title}><Description>{task.description}</Description></Panel>
    {task.examples?.length>0&&<Panel title="Namuna va kutilgan natija">
      {task.examples.map((example,index)=><div key={example.name||index} style={{marginBottom:12}}>
        <strong>{example.name||`Misol ${index+1}`}</strong>
        {example.input!==undefined&&<pre style={{whiteSpace:'pre-wrap'}}>Kirish: {JSON.stringify(example.input)}</pre>}
        <pre style={{whiteSpace:'pre-wrap'}}>Kutilgan chiqish: {typeof example.expected==='string'?example.expected:JSON.stringify(example.expected,null,2)}</pre>
      </div>)}
    </Panel>}
    {task.format&&<Panel title="Javobni qanday yozish kerak"><Description>{task.format}</Description></Panel>}
    <CodeEditor value={answer} onChange={setAnswer} onBlockedInput={countPaste}/>
    <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
      <Button onClick={()=>onHint?.(answer)} loading={hintLoading} disabled={hintLoading||submitting||hintsLeft===0}>{hintsLeft===0?'Bugungi ishoralar tugadi':hintsLeft>0?`Ishora so'rash (${hintsLeft} ta qoldi)`:"Ishora so'rash"}</Button>
      <Button type="primary" size="large" disabled={!answer.trim()||(task.type!=='output'&&unchanged)||submitting} loading={submitting} onClick={()=>onSubmit({taskId:task.id,answer,leaves,pastes})}>Javobni topshirish</Button>
    </div>
    {hints.length>0&&<Panel title="AI murabbiy ishoralari">{hints.map((item,index)=><div key={index} style={{marginBottom:12}}><Description>{index+1}. {item.hint}</Description><Tag>E'tibor beriladigan nuqta: {item.focus}</Tag></div>)}</Panel>}
  </Stack>
}
