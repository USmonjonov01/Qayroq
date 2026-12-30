import styled from 'styled-components'
import { colors, fonts, solid } from '../../theme'

export const Page = styled.main`
  position: relative;
  display: grid;
  grid-template-columns: 6fr 5fr;
  min-height: 100vh;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr;
  }
`

export const Art = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: clamp(24px, 6vw, 72px);
  background: ${solid.algorithm};
  color: #fff;
  clip-path: polygon(0 0, 100% 0, 88% 100%, 0 100%);

  h1 {
    font-family: ${fonts.display};
    font-size: clamp(48px, 8vw, 112px);
    font-weight: 800;
  }
  p {
    max-width: 26ch;
    margin: 12px 0 0;
    font-size: 20px;
  }

  @media (max-width: 760px) {
    min-height: 34vh;
    padding-bottom: 64px;
    clip-path: polygon(0 0, 100% 0, 100% 86%, 0 100%);
  }
`

export const Form = styled.form`
  display: grid;
  align-content: center;
  gap: 16px;
  width: min(100%, 420px);
  margin: 0 auto;
  padding: 32px 24px;

  h2 {
    font-family: ${fonts.display};
    font-size: 26px;
  }
  label {
    display: grid;
    gap: 6px;
    color: ${colors.muted};
  }
`

export const Corner = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 1;
`
