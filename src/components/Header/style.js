import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  max-width: 1040px;
  margin: 0 auto;
  padding: 18px 16px;
`

export const Brand = styled.span`
  font-family: ${fonts.display};
  font-size: 28px;
  font-weight: 800;
  border-bottom: 3px solid ${colors.muted};
`

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;

  a {
    padding: 6px 12px;
    border-radius: 8px;
    color: ${colors.muted};
  }
  a.active {
    color: ${colors.text};
    background: ${colors.panel};
  }
`

export const Main = styled.main`
  max-width: 1040px;
  margin: 0 auto;
  padding: 0 16px 48px;
`
