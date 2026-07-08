import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import styled from 'styled-components'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'

const userSchema = z.object({
  name: z.string().trim().min(2, 'Informe ao menos 2 caracteres'),
  email: z.email('E-mail inválido'),
})

export type UserFormData = z.infer<typeof userSchema>

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.shadow};
`

interface UserFormProps {
  onSubmit: (data: UserFormData) => Promise<unknown>
}

export function UserForm({ onSubmit }: UserFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserFormData>({ resolver: zodResolver(userSchema) })

  const submit = handleSubmit(async (data) => {
    await onSubmit(data)
    reset()
  })

  return (
    <Form onSubmit={submit} noValidate>
      <TextField label="Nome" placeholder="Nome completo" error={errors.name?.message} {...register('name')} />
      <TextField
        label="E-mail"
        type="email"
        placeholder="voce@exemplo.com"
        error={errors.email?.message}
        {...register('email')}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Salvando…' : 'Criar usuário'}
      </Button>
    </Form>
  )
}
