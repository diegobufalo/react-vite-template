import 'styled-components'
import type { AppTheme } from './theme'

// Tipa o `theme` recebido via props em todos os styled-components
declare module 'styled-components' {
  export interface DefaultTheme extends AppTheme {}
}
