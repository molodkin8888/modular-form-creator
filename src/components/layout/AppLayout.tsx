import styled from 'styled-components'
import { Outlet, Link } from 'react-router-dom'

export function AppLayout() {
  return (
    <Shell>
      <TopBar>
        <Brand to="/resources">Resources Management</Brand>
      </TopBar>
      <Main>
        <Outlet />
      </Main>
    </Shell>
  )
}

const Shell = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.surfaceAlt};
`

const TopBar = styled.header`
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.xl};
`

const Brand = styled(Link)`
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 1.125rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.inkStrong};
  text-decoration: none;
`

const Main = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.xl};
`
