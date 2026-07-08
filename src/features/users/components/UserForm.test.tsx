import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithTheme } from '@/test/render'
import { UserForm } from './UserForm'

describe('UserForm', () => {
  it('mostra erros de validação e não submete com dados inválidos', async () => {
    const onSubmit = vi.fn()
    renderWithTheme(<UserForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('Nome'), 'D')
    await userEvent.type(screen.getByLabelText('E-mail'), 'email-invalido')
    await userEvent.click(screen.getByRole('button', { name: 'Criar usuário' }))

    expect(await screen.findByText('Informe ao menos 2 caracteres')).toBeInTheDocument()
    expect(screen.getByText('E-mail inválido')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submete e limpa o formulário com dados válidos', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    renderWithTheme(<UserForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('Nome'), 'Diego')
    await userEvent.type(screen.getByLabelText('E-mail'), 'diego@example.com')
    await userEvent.click(screen.getByRole('button', { name: 'Criar usuário' }))

    expect(onSubmit).toHaveBeenCalledWith({ name: 'Diego', email: 'diego@example.com' })
    expect(screen.getByLabelText('Nome')).toHaveValue('')
  })
})
