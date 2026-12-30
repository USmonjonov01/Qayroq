import styled from 'styled-components'
import { solid, colors } from '../../theme'

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: 6px;

  > span {
    aspect-ratio: 1;
  }
`

export const Swatch = styled.span`
  display: grid;
  place-items: center;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  background: ${colors.sunken};
  color: ${colors.muted};

  &[data-kind='full'] {
    background: ${solid.good};
    color: #fff;
  }
  &[data-kind='part'] {
    background: ${colors.partial};
    color: ${colors.text};
  }
  &[data-kind='none'] {
    box-shadow: inset 0 0 0 1px ${colors.border};
  }
  &[data-today='true'] {
    box-shadow: 0 0 0 3px ${colors.text};
  }
`

export const Legend = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin-top: 14px;
  color: ${colors.muted};

  span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  ${Swatch} {
    width: 14px;
    height: 14px;
    border-radius: 4px;
  }
  strong {
    margin-left: auto;
    color: ${colors.text};
  }
`
