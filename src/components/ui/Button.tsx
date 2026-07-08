import styled, { css } from 'styled-components'

type Variant = 'primary' | 'ghost' | 'danger'

// Prop transiente ($) não vaza para o DOM
export const Button = styled.button<{ $variant?: Variant }>`
  border: none;
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 600;
  transition: background 0.15s ease;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ${({ theme, $variant = 'primary' }) => {
    switch ($variant) {
      case 'ghost':
        return css`
          background: transparent;
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.border};

          &:hover:not(:disabled) {
            background: ${theme.colors.background};
          }
        `
      case 'danger':
        return css`
          background: ${theme.colors.danger};
          color: #fff;

          &:hover:not(:disabled) {
            background: ${theme.colors.dangerHover};
          }
        `
      default:
        return css`
          background: ${theme.colors.primary};
          color: #fff;

          &:hover:not(:disabled) {
            background: ${theme.colors.primaryHover};
          }
        `
    }
  }}
`
