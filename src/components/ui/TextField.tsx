import type { ComponentProps } from 'react'
import { useId } from 'react'
import styled from 'styled-components'

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`

const Label = styled.label`
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 600;
`

const Input = styled.input<{ $hasError?: boolean }>`
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.colors.danger : theme.colors.border)};
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  background: ${({ theme }) => theme.colors.surface};

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 1px;
  }
`

const ErrorMessage = styled.span`
  font-size: ${({ theme }) => theme.font.sizes.sm};
  color: ${({ theme }) => theme.colors.danger};
`

interface TextFieldProps extends ComponentProps<'input'> {
  label: string
  error?: string
}

export function TextField({ label, error, id, ...inputProps }: TextFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <Field>
      <Label htmlFor={inputId}>{label}</Label>
      <Input id={inputId} $hasError={Boolean(error)} aria-invalid={Boolean(error)} {...inputProps} />
      {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
    </Field>
  )
}
