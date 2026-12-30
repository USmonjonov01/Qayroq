import styled from 'styled-components'
import { bevel, colors, fonts } from '../../theme'

export const Shell = styled.div`
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  min-height: 100vh;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
  }
`

export const Rail = styled.header`
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 24px 16px;

  @media (max-width: 760px) {
    position: static;
    height: auto;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 14px 14px 0;
  }
`

export const Brand = styled.span`
  align-self: flex-start;
  padding: 8px 20px 8px 14px;
  background: ${colors.slab};
  color: #fff;
  clip-path: ${bevel(14)};
  font-family: ${fonts.display};
  font-size: 18px;
  font-weight: 800;

  @media (max-width: 760px) {
    align-self: center;
  }
`

export const Nav = styled.nav`
  display: grid;
  gap: 4px;

  a {
    padding: 10px 14px;
    border-radius: 10px;
    color: ${colors.muted};
    font-weight: 600;
  }
  a:hover {
    color: ${colors.text};
  }
  a.active {
    background: ${colors.panel};
    color: ${colors.text};
  }

  @media (max-width: 760px) {
    order: 3;
    width: 100%;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    text-align: center;
  }
`

export const Foot = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-top: auto;

  @media (max-width: 760px) {
    flex-direction: row;
    align-items: center;
    margin-top: 0;

    /* Telefonda faqat belgi ko'rinadi, yozuv ekran o'quvchiga qoladi. */
    .label {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
`

export const Exit = styled.button`
  padding: 8px 14px;
  border: 0;
  background: none;
  color: ${colors.muted};
  font: inherit;
  cursor: pointer;

  &:hover {
    color: ${colors.bad};
  }
`

export const Main = styled.main`
  width: 100%;
  max-width: 1280px;
  min-width: 0;
  padding: 24px 24px 56px 8px;

  @media (max-width: 760px) {
    padding: 16px 14px 40px;
  }
`
