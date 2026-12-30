import styled from 'styled-components'
import { colors } from '../../theme'

export const List = styled.ul`
  display: grid;
  gap: 16px;
  max-height: 420px;
  overflow: auto;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    padding-left: 14px;
    border-left: 3px solid ${colors.border};
  }
  time {
    color: ${colors.muted};
    font-size: 13px;
  }
  p {
    margin: 4px 0 0;
    line-height: 1.6;
    white-space: pre-wrap;
  }
`

export const Empty = styled.p`
  margin: 0;
  color: ${colors.muted};
`
