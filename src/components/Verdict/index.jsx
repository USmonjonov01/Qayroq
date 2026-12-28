import { Quote } from './style'

export default function Verdict({ text, label = 'Bugungi AI xulosasi', pending = false }) {
  return (
    <Quote>
      <p>{pending ? 'AI bugungi xulosani yozyapti…' : text}</p>
      <footer>{pending ? 'Bugungi AI xulosasi' : label}</footer>
    </Quote>
  )
}
