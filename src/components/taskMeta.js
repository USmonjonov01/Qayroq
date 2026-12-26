export const typeLabel = {
  algorithm: 'Algoritm',
  output: 'Kod natijasi',
  react: 'React',
  review: 'AI xatosi',
}

export const formatTime = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
