import styled from 'styled-components'
import { colors } from '../../theme'

export const Box = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  padding: 20px;
  background: ${colors.panel};
  border-left: 4px solid ${({ $bad }) => ($bad ? colors.bad : colors.border)};
`

export const Text = styled.p`
  flex: 1;
  min-width: 200px;
  margin: 0;
  display: grid;
  gap: 4px;

  span {
    opacity: 0.7;
    font-size: 14px;
  }
`
