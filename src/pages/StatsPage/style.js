import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Numbers = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 12px 40px;
  margin: 12px 0 0;

  dt {
    color: ${colors.muted};
    font-size: 13px;
  }
  dd {
    margin: 0;
    font-family: ${fonts.display};
    font-size: 40px;
    font-weight: 700;
  }
`

export const Past = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    padding: 12px 0;
    border-top: 1px solid ${colors.border};
  }
  time {
    display: block;
    font-size: 13px;
    color: ${colors.muted};
  }
`
