import styled from 'styled-components'
import { fonts, colors } from '../theme'

export const Stack = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 16px;
`

export const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 16px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const PageHead = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px 24px;

  h1 {
    font-family: ${fonts.display};
    font-size: clamp(24px, 3.4vw, 34px);
    font-weight: 700;
    line-height: 1.25;
  }
  p {
    margin: 0;
    color: ${colors.muted};
  }
`
