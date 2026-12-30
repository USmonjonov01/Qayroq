import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Numbers = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  margin: 0;
  padding: 18px 22px;
  gap: 18px;
  border-radius: 16px;
  background: ${colors.panel};

  dt,
  dd {
    margin: 0;
  }
  dt,
  dd + dd {
    color: ${colors.muted};
  }
  dd:first-of-type {
    font-family: ${fonts.display};
    font-size: 30px;
    font-weight: 700;
    line-height: 1.5;
  }
`
