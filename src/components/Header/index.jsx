import { NavLink, Outlet } from 'react-router-dom'
import ThemeToggle from '../ThemeToggle'
import { Brand, Exit, Foot, Main, Nav, Rail, Shell } from './style'

export default function AppLayout({ onLogout }) {
  return (
    <Shell>
      <Rail>
        <Brand>qayroq</Brand>
        <Nav aria-label="Asosiy">
          <NavLink to="/" end>Bugun</NavLink>
          <NavLink to="/stats">Statistika</NavLink>
          <NavLink to="/profile">Profil</NavLink>
        </Nav>
        <Foot>
          <ThemeToggle />
          <Exit type="button" onClick={onLogout}>Chiqish</Exit>
        </Foot>
      </Rail>
      <Main><Outlet /></Main>
    </Shell>
  )
}
