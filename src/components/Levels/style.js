import styled from 'styled-components'
import { colors } from '../../theme'

export const List = styled.ul`
  display: grid;
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;

  header {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }
  small {
    color: ${colors.muted};
  }
`

export const Track = styled.div`
  height: 14px;
  margin: 8px 0 6px;
  border-radius: 4px;
  background: ${({ $type, $part }) =>
    `linear-gradient(90deg, ${colors[$type]} ${$part}%, ${colors.sunken} ${$part}%)`};
`
