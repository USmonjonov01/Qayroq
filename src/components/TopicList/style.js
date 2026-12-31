import styled from 'styled-components'
import { colors } from '../../theme'

export const Topics = styled.ul`
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: grid;
    padding-left: 14px;
    border-left: 4px solid ${colors.spark};
  }
  small {
    color: ${colors.muted};
  }
`
