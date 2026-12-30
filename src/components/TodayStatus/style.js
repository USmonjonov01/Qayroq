import styled from 'styled-components'
import { colors } from '../../theme'

export const Box = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  padding: 22px;
  border-radius: 16px;
  background: ${colors.panel};
  border: 2px ${({ $bad }) => ($bad ? `solid ${colors.bad}` : `dashed ${colors.border}`)};
`

export const Text = styled.div`
  flex: 1;
  min-width: 200px;

  strong {
    display: block;
  }
  span {
    color: ${colors.muted};
  }
`
