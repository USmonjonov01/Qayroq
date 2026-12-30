import styled from 'styled-components'
import { colors } from '../../theme'

export const Box = styled.section`
  background: ${colors.panel};
  border-radius: 16px;
  padding: 22px;
  min-width: 0;

  h2 {
    margin-bottom: 14px;
    font-size: 17px;
    font-weight: 700;
  }
`
