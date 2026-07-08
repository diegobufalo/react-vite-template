import styled from 'styled-components'

const Title = styled.h1`
  font-size: ${({ theme }) => theme.font.sizes.xl};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`

const Text = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;
`

export function HomePage() {
  return (
    <section>
      <Title>Bem-vindo 👋</Title>
      <Text>
        Template React + Vite com estrutura feature-based: React Query para estado de servidor,
        Zustand para estado de client, react-hook-form + zod nos formulários e styled-components
        no visual. Veja a feature de exemplo em <strong>Usuários</strong>.
      </Text>
    </section>
  )
}
