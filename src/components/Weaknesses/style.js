import styled from 'styled-components'
import { colors } from '../../theme'

export const List = styled.ol`
  display: grid;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;

  header {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }
  header span,
  small {
    color: ${colors.muted};
  }
  p {
    margin: 6px 0 0;
    line-height: 1.5;
  }
`

export const Bar = styled.div`
  height: 8px;
  margin: 8px 0 6px;
  width: ${({ $part }) => Math.max(6, $part * 100)}%;
  border-radius: 99px;
  background: ${({ $type }) => colors[$type] ?? colors.text};
`

export const Empty = styled.p`
  margin: 0;
  color: ${colors.muted};
`
