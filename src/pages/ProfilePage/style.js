import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Head = styled.header`
  margin-top: 12px;

  h1 {
    margin: 0;
    font-family: ${fonts.display};
    font-size: clamp(44px, 9vw, 88px);
    font-weight: 800;
    line-height: 1;
  }
  p {
    margin: 4px 0 24px;
    color: ${colors.muted};
  }
`

export const Levels = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    display: flex;
    justify-content: space-between;
    padding: 8px 0 8px 12px;
    border-left: 3px solid ${colors.border};
    margin-bottom: 8px;
  }
`
