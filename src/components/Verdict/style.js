import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Quote = styled.blockquote`
  margin: 0;
  padding: 22px 0 22px 22px;
  border-left: 6px solid ${colors.muted};

  p {
    margin: 0 0 10px;
    font-family: ${fonts.display};
    font-size: 30px;
    font-weight: 600;
    line-height: 1.15;
  }
  footer {
    color: ${colors.muted};
    font-size: 13px;
  }
`
