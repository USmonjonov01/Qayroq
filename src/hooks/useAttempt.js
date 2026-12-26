import { useCallback, useEffect, useRef, useState } from 'react'

// Brauzer taymeri faqat faol tab vaqtini ko'rsatadi; yakuniy vaqt server sessiyalaridan olinadi.
export default function useAttempt(initialSeconds = 0) {
  const elapsed = useRef(initialSeconds)
  const resumedAt = useRef(0)
  const [seconds,setSeconds]=useState(initialSeconds)
  const [leaves,setLeaves]=useState(0)
  const [pastes,setPastes]=useState(0)
  useEffect(()=>{
    if(document.visibilityState==='visible')resumedAt.current=Date.now()
    const tick=()=>setSeconds(elapsed.current+(resumedAt.current?Math.floor((Date.now()-resumedAt.current)/1000):0))
    const onVisibility=()=>{
      if(document.visibilityState==='hidden'){
        if(resumedAt.current){elapsed.current+=Math.floor((Date.now()-resumedAt.current)/1000);resumedAt.current=0;tick()}
      }else if(!resumedAt.current){resumedAt.current=Date.now();tick()}
    }
    const onBlur=()=>setLeaves((n)=>n+1)
    const timer=setInterval(tick,1000)
    document.addEventListener('visibilitychange',onVisibility)
    window.addEventListener('blur',onBlur)
    return()=>{clearInterval(timer);document.removeEventListener('visibilitychange',onVisibility);window.removeEventListener('blur',onBlur)}
  },[])
  const countPaste=useCallback(()=>setPastes((n)=>n+1),[])
  return {seconds,leaves,pastes,countPaste}
}
