// Tokens de design: fonte única de verdade para cores, espaçamento e tipografia.
// Nenhum componente usa valor hardcoded — tudo vem daqui via ThemeProvider.
export const theme = {
  colors: {
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    textMuted: '#64748b',
    primary: '#2563eb',
    primaryHover: '#1d4ed8',
    danger: '#dc2626',
    dangerHover: '#b91c1c',
    border: '#e2e8f0',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  radii: {
    sm: '6px',
    md: '10px',
  },
  font: {
    family: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    sizes: {
      sm: '0.875rem',
      md: '1rem',
      lg: '1.25rem',
      xl: '1.75rem',
    },
  },
  shadow: '0 1px 3px rgba(15, 23, 42, 0.08)',
} as const

export type AppTheme = typeof theme
