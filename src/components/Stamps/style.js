import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 12px;
`

// Temirga urilgan tamg'a: olinmagani faqat kontur.
export const Stamp = styled.li`
  padding: 14px;
  border: 2px ${({ $earned }) => ($earned ? `solid ${colors.good}` : `dashed ${colors.border}`)};
  border-radius: 14px 2px;
  color: ${({ $earned }) => ($earned ? colors.text : colors.muted)};

  strong {
    display: block;
    font-family: ${fonts.display};
    font-size: 20px;
  }
  span {
    font-size: 12px;
  }
`
