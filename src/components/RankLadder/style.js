import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Ladder = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 3px;
`

export const Step = styled.li`
  flex: 1;
  padding-top: 10px;
  border-top: 10px solid ${({ $passed, $current }) => ($passed ? colors.good : $current ? colors.text : colors.border)};
  color: ${({ $passed, $current }) => ($passed || $current ? colors.text : colors.muted)};
  font-family: ${fonts.display};
  font-size: 20px;
  font-weight: ${({ $current }) => ($current ? 800 : 500)};

  small {
    display: block;
    font-family: ${fonts.body};
    font-size: 12px;
    color: ${colors.muted};
  }
`
