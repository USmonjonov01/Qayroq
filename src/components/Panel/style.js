import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Box = styled.section`
  background: ${colors.panel};
  border-radius: 4px;
  padding: 22px;
  min-width: 0;

  h2 {
    margin: 0 0 16px;
    font-family: ${fonts.display};
    font-size: 24px;
    font-weight: 700;
  }
`
