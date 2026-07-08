// O hook é testado contra o MSW: a request do axios acontece de verdade
// e é interceptada, validando service + hook + contrato juntos.
import { describe, expect, it } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryWrapper } from '@/test/render'
import { mockUsers } from '@/mocks/handlers'
import { useCreateUser, useUsers } from './useUsers'

describe('useUsers', () => {
  it('carrega a página de usuários da API', async () => {
    const { result } = renderHook(() => useUsers(0, 20), { wrapper: QueryWrapper })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data?.data).toHaveLength(mockUsers.length)
    expect(result.current.data?.total).toBe(mockUsers.length)
    expect(result.current.data?.data[0].email).toBe('diego@example.com')
  })
})

describe('useCreateUser', () => {
  it('cria um usuário e devolve o registro com id', async () => {
    const { result } = renderHook(() => useCreateUser(), { wrapper: QueryWrapper })

    const created = await result.current.mutateAsync({
      name: 'Novo',
      email: 'novo@example.com',
    })

    expect(created.id).toBeTruthy()
    expect(created.email).toBe('novo@example.com')
  })
})
