import { useEffect, useState } from 'react'
import { Text } from './style'

const untilMidnight = () => {
  const now = new Date()
  const end = new Date(now)
  end.setHours(24, 0, 0, 0)
  const total = Math.floor((end - now) / 1000)
  return [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}

export default function Countdown() {
  const [left, setLeft] = useState(untilMidnight)

  useEffect(() => {
    const timer = setInterval(() => setLeft(untilMidnight()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <Text>
      Kun tugashiga <b>{left}</b> qoldi
    </Text>
  )
}
