import styled from 'styled-components'
import { colors } from '../../theme'

export const List = styled.ul`
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Row = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 0 4px 12px;
  border-left: 4px solid ${({ $type }) => colors[$type]};

  strong {
    display: block;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  small {
    color: ${colors.muted};
  }
`

export const Empty = styled.p`
  margin: 0;
  color: ${colors.muted};
`
