import styled from 'styled-components'
import { colors } from '../../theme'

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
`

export const Row = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-left: 12px;
  border-left: 3px solid ${colors.bad};

  small {
    color: ${colors.muted};
  }
`
