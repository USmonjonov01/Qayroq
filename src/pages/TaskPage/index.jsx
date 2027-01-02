import { useEffect, useRef, useState } from 'react'
import { Button } from 'antd'
import CodeEditor from '../../components/CodeEditor'
import LessonPanel from '../../components/LessonPanel'
import MethodLab from '../../components/MethodLab'
import ResultPanel from '../../components/ResultPanel'
import Runner from '../../components/Runner'
import { formatTime, typeLabel } from '../../components/taskMeta'
import useAttempt from '../../hooks/useAttempt'
import { setProtected } from '../../runner/guard'
import { Actions, Bar, Brief, Chip, Clock, Description, Example, Focus, Hint, Pane, Stack, Tabs, TimeLine, Work, Bench } from './style'

export default function TaskPage({task,initialSeconds=0,solving=true,outcome=null,submitting=false,onExplain,onAnalyze,onRetry,onStudy,onSubmit,onHint,hint,hintLoading=false,hintsLeft,onStop}) {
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
  const limit=task.minutes*60
  const unchanged=answer.trim()===previous.trim()
  const hints=[...(task.hints??[])]
  if(hint&&hint.count>hints.length)hints.push(hint)

  // Chap oyna: yangi ishora yoki natija kelganda o'zi ochiladi.
  // Dars bor bo'lsa, birinchi urinishdan oldin o'shandan boshlanadi.
  const lesson=task.lesson
  const [tab,setTab]=useState(!solving?'result':lesson&&!task.attemptsCount?'lesson':'brief')
  const [seen,setSeen]=useState({solving,hints:hints.length})
  if(seen.solving!==solving||seen.hints!==hints.length){
    setSeen({solving,hints:hints.length})
    if(seen.solving!==solving)setTab(solving?'brief':'result')
    else if(hints.length>seen.hints)setTab('hints')
  }
  const tabs=[lesson&&['lesson','Dars'],['brief','Shart'],hints.length>0&&['hints',`Ishoralar (${hints.length})`],outcome&&['result',solving?'Oldingi natija':'Natija']].filter(Boolean)
  const active=tabs.some(([key])=>key===tab)?tab:'brief'
  // Dars ochiq turganda vaqt ham, sahifadan chiqish ham sanalmaydi; javob yozish yopiq.
  const studying=solving&&!submitting&&active==='lesson'
  useEffect(()=>{onStudy?.(studying)},[studying,onStudy])
  const {seconds,leaves,pastes,countPaste}=useAttempt(initialSeconds,solving&&!submitting&&!studying)
  const shown=solving?seconds:(outcome?.attempt.seconds??seconds)
  const briefRef=useRef(null)
  const openBrief=()=>{setTab('brief');briefRef.current?.scrollIntoView({behavior:'smooth',block:'start'})}
  useEffect(()=>{if(!solving)briefRef.current?.scrollIntoView({behavior:'smooth',block:'start'})},[solving])

  const actions=solving&&<Actions>
    <Button onClick={()=>onHint?.(answer)} loading={hintLoading} disabled={studying||hintLoading||submitting||hintsLeft===0}>{hintsLeft===0?'Bugungi ishoralar tugadi':hintsLeft>0?`Ishora so'rash (${hintsLeft} ta qoldi)`:"Ishora so'rash"}</Button>
    <Button type="primary" disabled={studying||!answer.trim()||(!isOutput&&unchanged)||submitting} loading={submitting} onClick={()=>onSubmit({taskId:task.id,answer,leaves,pastes})}>Javobni topshirish</Button>
  </Actions>

  return <Stack>
    <Bar $type={task.type}>
      <Button onClick={onStop} disabled={submitting}>{solving?'Seansni tugatish':'Bosh sahifa'}</Button>
      <div>
        <h1>{task.title}</h1>
        <p><b>{typeLabel[task.type]}</b><span>{task.level}</span>{task.attemptsCount>0&&<span>Urinishlar: {task.attemptsCount}</span>}{solving&&leaves>0&&<Chip>Sahifadan chiqish: {leaves}</Chip>}{solving&&pastes>0&&<Chip>Paste urinishi: {pastes}</Chip>}</p>
      </div>
      <Clock $over={shown>limit}>{formatTime(shown)}<small>/ {formatTime(limit)}{studying&&", to'xtab turibdi"}</small></Clock>
    </Bar>
    <TimeLine $type={task.type} $over={shown>limit} $part={Math.min(1,shown/limit)} aria-hidden="true" />

    <Bench>
      <Brief ref={briefRef}>
        <Tabs role="tablist">{tabs.map(([key,label])=><button key={key} type="button" role="tab" aria-selected={active===key} onClick={()=>setTab(key)}>{label}</button>)}</Tabs>
        {lesson&&<Pane hidden={active!=='lesson'}>{active==='lesson'&&<LessonPanel lesson={lesson} onDone={openBrief}/>}</Pane>}
        <Pane hidden={active!=='brief'}>
          {task.focus&&<Focus><strong>Zaif joyingiz ustida</strong>{task.focus}</Focus>}
          <Description>{task.description}</Description>
          {task.examples?.length>0&&<>
            <h2>Namunalar</h2>
            {task.examples.map((example,index)=><Example key={example.name||index}>
              <strong>{example.name||`Misol ${index+1}`}</strong>
              <dl>
                {example.input!==undefined&&<><dt>Kirish</dt><dd>{JSON.stringify(example.input)}</dd></>}
                <dt>Chiqish</dt><dd>{typeof example.expected==='string'?example.expected:JSON.stringify(example.expected,null,2)}</dd>
              </dl>
            </Example>)}
          </>}
          {task.format&&<><h2>Javobni qanday yozish kerak</h2><Description>{task.format}</Description></>}
        </Pane>
        {hints.length>0&&<Pane hidden={active!=='hints'}>{hints.map((item,index)=><Hint key={index}><Description>{item.hint}</Description><small>E'tibor beriladigan nuqta: {item.focus}</small></Hint>)}</Pane>}
        {outcome&&<Pane hidden={active!=='result'}>
          <ResultPanel key={outcome.attempt.id} {...outcome} onExplain={onExplain} onAnalyze={onAnalyze}/>
          {!solving&&task.status!=='done'&&<Button type="primary" size="large" onClick={onRetry}>Yana urinib ko'rish</Button>}
        </Pane>}
      </Brief>

      <Work>
        <CodeEditor value={answer} onChange={setAnswer} onBlockedInput={countPaste} readOnly={!solving||submitting||studying} label={studying?"Kod yozish uchun topshiriqqa o'ting":isOutput?'Javobingiz: chiqadigan qatorlar':'Kodingiz'} compact={isOutput}/>
        {isOutput
          ? <>{actions}{solving&&<MethodLab onBlockedInput={countPaste}/>}</>
          : <Runner type={task.type} code={answer} functionName={functionName} examples={task.type==='react'?[]:task.examples} actions={actions}/>}
      </Work>
    </Bench>
  </Stack>
}
