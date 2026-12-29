import { useEffect, useRef } from 'react'
import { Frame } from './style'

// allow-same-origin yo'q: ichidagi kod sessiya va xotiraga kira olmaydi.
export default function ReactPreview({ code, onMessage }) {
  const frame = useRef(null)
  useEffect(() => {
    const listen = ({ data, source }) => {
      if (source !== frame.current?.contentWindow || data?.source !== 'qayroq-frame') return
      if (data.type === 'ready') frame.current.contentWindow.postMessage({ type: 'render', code }, '*')
      else onMessage(data)
    }
    window.addEventListener('message', listen)
    // Tinglovchi o'rnatilgandan keyin yuklanadi, "ready" signali yo'qolmaydi.
    frame.current.src = '/runner.html'
    return () => window.removeEventListener('message', listen)
  }, [code, onMessage])
  return <Frame ref={frame} title="Komponent ko'rinishi" sandbox="allow-scripts allow-forms" />
}
