// Handlers do MSW: interceptam as requests reais nos testes,
// devolvendo respostas no mesmo contrato da API.
import { http, HttpResponse } from 'msw'
import type { Page } from '@/types/api'
import type { CreateUserDTO, User } from '@/features/users'

const API_URL = 'http://localhost:8080/api/v1'

export const mockUsers: User[] = [
  {
    id: '5f0c8b6e-7a70-4a2e-9b5a-111111111111',
    name: 'Diego',
    email: 'diego@example.com',
    createdAt: '2026-07-08T12:00:00Z',
    updatedAt: '2026-07-08T12:00:00Z',
  },
  {
    id: '5f0c8b6e-7a70-4a2e-9b5a-222222222222',
    name: 'Maria',
    email: 'maria@example.com',
    createdAt: '2026-07-08T13:00:00Z',
    updatedAt: '2026-07-08T13:00:00Z',
  },
]

export const handlers = [
  http.get(`${API_URL}/users`, ({ request }) => {
    const url = new URL(request.url)
    const page = Number(url.searchParams.get('page') ?? 0)
    const size = Number(url.searchParams.get('size') ?? 20)

    const body: Page<User> = { data: mockUsers, page, size, total: mockUsers.length }
    return HttpResponse.json(body)
  }),

  http.post(`${API_URL}/users`, async ({ request }) => {
    const payload = (await request.json()) as CreateUserDTO
    const created: User = {
      id: '5f0c8b6e-7a70-4a2e-9b5a-333333333333',
      ...payload,
      createdAt: '2026-07-08T14:00:00Z',
      updatedAt: '2026-07-08T14:00:00Z',
    }
    return HttpResponse.json(created, { status: 201 })
  }),

  http.delete(`${API_URL}/users/:id`, () => new HttpResponse(null, { status: 204 })),
]
