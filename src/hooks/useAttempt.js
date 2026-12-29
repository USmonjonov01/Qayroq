import { useCallback, useEffect, useRef, useState } from 'react'

// Brauzer taymeri faqat faol tab vaqtini ko'rsatadi; yakuniy vaqt server sessiyalaridan olinadi.
// running=false bo'lsa (javob topshirildi) vaqt ham, sahifadan chiqish ham sanalmaydi.
export default function useAttempt(initialSeconds = 0, running = true) {
  const elapsed = useRef(initialSeconds)
  const [seconds,setSeconds]=useState(initialSeconds)
  const [leaves,setLeaves]=useState(0)
  const [pastes,setPastes]=useState(0)
  useEffect(()=>{
    if(!running)return undefined
    let resumedAt=document.visibilityState==='visible'?Date.now():0
    const total=()=>elapsed.current+(resumedAt?Math.floor((Date.now()-resumedAt)/1000):0)
    const tick=()=>setSeconds(total())
    const onVisibility=()=>{
      if(document.visibilityState==='hidden'){elapsed.current=total();resumedAt=0}
      else if(!resumedAt)resumedAt=Date.now()
      tick()
    }
    // Ko'rinish oynasi (iframe) ichiga bosish sahifadan chiqish emas.
    const onBlur=()=>setTimeout(()=>{if(document.activeElement?.tagName!=='IFRAME')setLeaves((n)=>n+1)},0)
    const timer=setInterval(tick,1000)
    document.addEventListener('visibilitychange',onVisibility)
    window.addEventListener('blur',onBlur)
    return()=>{elapsed.current=total();clearInterval(timer);document.removeEventListener('visibilitychange',onVisibility);window.removeEventListener('blur',onBlur)}
  },[running])
  const countPaste=useCallback(()=>setPastes((n)=>n+1),[])
  return {seconds,leaves,pastes,countPaste}
}
