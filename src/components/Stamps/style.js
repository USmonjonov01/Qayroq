import styled from 'styled-components'
import { bevel, colors } from '../../theme'

export const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Stamp = styled.li`
  padding: 14px;
  border-radius: 12px 0 12px 12px;
  clip-path: ${bevel(18)};
  background: ${({ $earned }) => ($earned ? colors.text : colors.sunken)};
  color: ${({ $earned }) => ($earned ? '#fff' : colors.muted)};

  strong {
    display: block;
    margin-bottom: 4px;
  }
  span {
    font-size: 13px;
  }
`
