import styled from 'styled-components'
import { bevel, colors, solid } from '../../theme'

export const Ladder = styled.ol`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  align-items: end;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Step = styled.li`
  position: relative;
  min-height: 52px;
  padding: 10px 8px;
  clip-path: ${bevel(14)};
  font-weight: 700;
  background: ${({ $passed, $current }) =>
    $current ? solid.algorithm : $passed ? colors.slab : colors.panel};
  color: ${({ $passed, $current }) => ($current || $passed ? '#fff' : colors.muted)};
  padding-bottom: ${({ $current }) => ($current ? '24px' : '10px')};

  small {
    display: block;
    font-weight: 400;
  }

  @media (max-width: 560px) {
    small {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
`
