import styled from 'styled-components'
import { colors } from '../../theme'

export const Stack = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
`

export const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
`

export const Clock = styled.span`
  margin-left: auto;
  font-size: 24px;
  font-variant-numeric: tabular-nums;
  color: ${({ $over }) => ($over ? colors.bad : colors.text)};
`

export const Description = styled.pre`
  margin: 0;
  white-space: pre-wrap;
  font-family: 'JetBrains Mono Variable', monospace;
  line-height: 1.6;
`
