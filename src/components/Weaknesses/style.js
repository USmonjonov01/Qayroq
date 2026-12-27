import styled from 'styled-components'
import { colors } from '../../theme'

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 16px;

  li {
    padding-left: 12px;
    border-left: 3px solid ${colors.bad};
    line-height: 1.6;
  }
  small {
    display: block;
    color: ${colors.muted};
  }
`
