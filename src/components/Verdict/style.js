import styled from 'styled-components'
import { bevel, colors } from '../../theme'

export const Quote = styled.blockquote`
  margin: 0;
  padding: 22px;
  background: ${colors.text};
  color: #fff;
  border-radius: 16px 0 16px 16px;
  clip-path: ${bevel(28)};

  p {
    margin: 0 0 12px;
    font-size: 17px;
    line-height: 1.6;
    white-space: pre-wrap;
  }
  footer {
    color: #aeb4c8;
    font-size: 13px;
  }
`
