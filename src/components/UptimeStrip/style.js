import styled from 'styled-components'
import { colors } from '../../theme'

// UptimeRobot uslubida: har chiziq bitta kun.
export const Strip = styled.div`
  display: flex;
  gap: 3px;
  height: 34px;
`

export const Tick = styled.span`
  flex: 1;
  border-radius: 2px;
  background: ${({ $done }) => ($done === 5 ? colors.good : $done === 0 ? colors.bad : colors.muted)};
`

export const Legend = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
  font-size: 13px;
  color: ${colors.muted};
`
