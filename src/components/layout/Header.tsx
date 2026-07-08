import { NavLink } from 'react-router-dom'
import styled from 'styled-components'

const Bar = styled.header`
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
`

const Brand = styled.span`
  font-size: ${({ theme }) => theme.font.sizes.lg};
  font-weight: 700;
`

const Nav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};

  a {
    color: ${({ theme }) => theme.colors.textMuted};
    font-weight: 500;

    &.active {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`

export function Header() {
  return (
    <Bar>
      <Brand>React Vite Template</Brand>
      <Nav>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/users">Usuários</NavLink>
      </Nav>
    </Bar>
  )
}
