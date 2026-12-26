import { useCallback, useEffect, useRef, useState } from 'react'

// Bitta urinishni kuzatadi: vaqt, sahifadan chiqishlar, paste urinishlari.
export default function useAttempt(initialSeconds = 0) {
  const startedAt = useRef(0)
  const [seconds, setSeconds] = useState(initialSeconds)
  const [leaves, setLeaves] = useState(0)
  const [pastes, setPastes] = useState(0)

  useEffect(() => {
    startedAt.current = Date.now() - initialSeconds * 1000
    // Fon tabida interval sekinlashadi, shuning uchun vaqt Date.now() dan hisoblanadi.
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - startedAt.current) / 1000)), 1000)
    // blur boshqa tabga ham, boshqa dasturga ham o'tishni ushlaydi.
    const onBlur = () => setLeaves((n) => n + 1)
    window.addEventListener('blur', onBlur)

    return () => {
      clearInterval(timer)
      window.removeEventListener('blur', onBlur)
    }
  }, [])

  const countPaste = useCallback(() => setPastes((n) => n + 1), [])

  return { seconds, leaves, pastes, countPaste }
}
