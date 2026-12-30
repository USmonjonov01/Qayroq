import styled from 'styled-components'
import { solid, bevel, colors, fonts } from '../../theme'

export const Meter = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 6px;

  span {
    height: 10px;
    background: ${colors.border};
    clip-path: ${bevel(8)};
  }
  span[data-done='true'] {
    background: ${colors.good};
  }
`

export const AllDone = styled.section`
  padding: 32px;
  background: ${solid.good};
  color: #fff;
  border-radius: 16px 0 16px 16px;
  clip-path: ${bevel(64)};

  h2 {
    font-family: ${fonts.display};
    font-size: clamp(24px, 4vw, 36px);
  }
  p {
    margin: 10px 0 0;
  }
`
