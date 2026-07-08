// React Query na frente do service: cache, retry e invalidação centralizados.
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { usersService } from '../services/users.service'

const USERS_KEY = 'users'

export function useUsers(page = 0, size = 20) {
  return useQuery({
    queryKey: [USERS_KEY, { page, size }],
    queryFn: () => usersService.list(page, size),
    placeholderData: keepPreviousData,
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: usersService.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [USERS_KEY] }),
  })
}

export function useDeleteUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: usersService.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [USERS_KEY] }),
  })
}
