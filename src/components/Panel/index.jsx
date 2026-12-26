import { Box } from './style'

export default function Panel({ title, children }) {
  return (
    <Box>
      {title && <h2>{title}</h2>}
      {children}
    </Box>
  )
}
