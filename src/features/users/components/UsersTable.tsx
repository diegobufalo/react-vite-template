import styled from 'styled-components'
import { Button } from '@/components/ui/Button'
import { formatDate } from '@/utils/format'
import type { User } from '../types'

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadow};

  th,
  td {
    text-align: left;
    padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    font-size: ${({ theme }) => theme.font.sizes.sm};
  }

  th {
    color: ${({ theme }) => theme.colors.textMuted};
    font-weight: 600;
  }

  tr:last-child td {
    border-bottom: none;
  }
`

interface UsersTableProps {
  users: User[]
  onDelete: (id: string) => void
  isDeleting?: boolean
}

export function UsersTable({ users, onDelete, isDeleting }: UsersTableProps) {
  return (
    <Table>
      <thead>
        <tr>
          <th>Nome</th>
          <th>E-mail</th>
          <th>Criado em</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{formatDate(user.createdAt)}</td>
            <td>
              <Button $variant="danger" disabled={isDeleting} onClick={() => onDelete(user.id)}>
                Excluir
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
