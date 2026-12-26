import { NavLink, Outlet } from 'react-router-dom'
import { Brand, Header, Main, Nav } from './style'

export default function AppLayout() {
  return (
    <>
      <Header>
        <Brand>Qayroq</Brand>
        <Nav>
          <NavLink to="/" end>Bosh sahifa</NavLink>
          <NavLink to="/stats">Statistika</NavLink>
          <NavLink to="/profile">Profil</NavLink>
        </Nav>
      </Header>
      <Main>
        <Outlet />
      </Main>
    </>
  )
}
