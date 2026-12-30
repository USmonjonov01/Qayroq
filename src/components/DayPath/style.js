import styled from 'styled-components'
import { solid, colors } from '../../theme'

export const List = styled.ol`
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Step = styled.button`
  width: 100%;
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  padding: 10px;
  border: 2px solid transparent;
  border-radius: 12px;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;

  &:hover {
    background: ${colors.sunken};
  }
  &[aria-current='step'] {
    border-color: ${({ $type }) => colors[$type]};
  }
  b {
    display: grid;
    place-items: center;
    height: 36px;
    border-radius: 10px;
    background: ${({ $done, $type }) => ($done ? solid.good : `color-mix(in srgb, ${colors[$type]} 14%, transparent)`)};
    color: ${({ $done, $type }) => ($done ? '#fff' : colors[$type])};
  }
  strong {
    display: block;
    font-weight: 600;
    overflow-wrap: anywhere;
    color: ${({ $done }) => ($done ? colors.muted : colors.text)};
  }
  small,
  em {
    color: ${colors.muted};
    font-size: 13px;
    font-style: normal;
  }
  em {
    font-variant-numeric: tabular-nums;
  }
`
