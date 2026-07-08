import { useState } from 'react'
import styled from 'styled-components'
import { Button } from '@/components/ui/Button'
import { UserForm, UsersTable, useCreateUser, useDeleteUser, useUsers } from '@/features/users'

const Title = styled.h1`
  font-size: ${({ theme }) => theme.font.sizes.xl};
`

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`

const Pagination = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};

  span {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: ${({ theme }) => theme.font.sizes.sm};
  }
`

const Feedback = styled.p<{ $error?: boolean }>`
  color: ${({ theme, $error }) => ($error ? theme.colors.danger : theme.colors.textMuted)};
`

const PAGE_SIZE = 20

export function UsersPage() {
  const [page, setPage] = useState(0)
  const { data, isPending, isError } = useUsers(page, PAGE_SIZE)
  const createUser = useCreateUser()
  const deleteUser = useDeleteUser()

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1

  return (
    <Stack>
      <Title>Usuários</Title>

      <UserForm onSubmit={(formData) => createUser.mutateAsync(formData)} />
      {createUser.isError && <Feedback $error>Não foi possível criar o usuário.</Feedback>}

      {isPending && <Feedback>Carregando…</Feedback>}
      {isError && <Feedback $error>Erro ao carregar os usuários. A API está no ar?</Feedback>}

      {data &&
        (data.data.length === 0 ? (
          <Feedback>Nenhum usuário cadastrado ainda.</Feedback>
        ) : (
          <>
            <UsersTable
              users={data.data}
              onDelete={(id) => deleteUser.mutate(id)}
              isDeleting={deleteUser.isPending}
            />
            <Pagination>
              <Button $variant="ghost" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
                Anterior
              </Button>
              <span>
                Página {page + 1} de {totalPages} — {data.total} no total
              </span>
              <Button
                $variant="ghost"
                disabled={page + 1 >= totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Próxima
              </Button>
            </Pagination>
          </>
        ))}
    </Stack>
  )
}
