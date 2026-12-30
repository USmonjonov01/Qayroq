import { NavLink, Outlet } from 'react-router-dom'
import { Brand, Exit, Main, Nav, Rail, Shell } from './style'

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
        <Exit type="button" onClick={onLogout}>Chiqish</Exit>
      </Rail>
      <Main><Outlet /></Main>
    </Shell>
  )
}
