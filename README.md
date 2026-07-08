# react-vite-template

Template React + Vite (TypeScript) com estrutura *feature-based*, consumidor das APIs REST dos templates de back-end (`spring-boot-template` / `golang-template`). Inclui a feature de exemplo `users` funcionando de ponta a ponta: service → hook React Query → página, com formulário validado e testes.

## Stack

- **React 19 + Vite** (TypeScript)
- **axios** — cliente HTTP (instância única em `lib/api.ts`, com token e 401 centralizados)
- **@tanstack/react-query** — *server state*: cache, retry, invalidação
- **zustand** — estado global de client (sessão)
- **react-router-dom** — roteamento
- **react-hook-form + zod** — formulários com validação de schema
- **styled-components** — estilização com theme tipado (`styles/theme.ts`)
- **Testes:** Vitest + Testing Library + **MSW** (intercepta as requests reais)

## Pré-requisitos

- Node 20+
- Uma API rodando em `http://localhost:8080` (suba o `spring-boot-template` ou o `golang-template`)

## Como rodar

```bash
cp .env.example .env.local   # ajuste a VITE_API_URL se necessário
npm install
npm run dev                  # http://localhost:5173
```

## Scripts

| Script | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Type-check + build de produção |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | Lint (oxlint) |
| `npm test` | Testes (Vitest, uma execução) |
| `npm run test:watch` | Testes em watch mode |
| `npm run format` | Prettier em tudo |

## Variáveis de ambiente

Prefixo `VITE_` é obrigatório para expor ao client. `.env.example` commitado; `.env.local` ignorado.

| Variável | Exemplo | Descrição |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8080/api/v1` | URL base da API, já versionada |

## Estrutura

```
src/
├── components/
│   ├── ui/          # Genéricos: Button, TextField
│   └── layout/      # Header, AppLayout
├── features/        # Cada funcionalidade isolada com tudo que precisa
│   └── users/
│       ├── components/   # UserForm (RHF+zod), UsersTable
│       ├── hooks/        # useUsers, useCreateUser, useDeleteUser
│       ├── services/     # Chamadas de API (funções puras)
│       ├── types/
│       └── index.ts      # Barrel: API pública da feature
├── hooks/           # Globais (useDebounce)
├── lib/             # api.ts (axios), query-client.ts
├── mocks/           # Handlers e server do MSW
├── pages/           # Um componente por rota
├── routes/          # createBrowserRouter
├── store/           # Zustand (auth)
├── styles/          # theme, GlobalStyle, tipagem do DefaultTheme
├── test/            # setup do Vitest/MSW + helpers de render
├── types/           # Contrato da API: Page<T>, ApiError
└── utils/           # Funções puras (formatDate)
```

## Convenções

- **Componente nunca chama o axios diretamente** — sempre service + hook de query/mutation.
- Estado de servidor no React Query; Zustand guarda só estado de client (sessão, tema, UI).
- **Feature não importa de outra feature**; código compartilhado sobe para `components/ui`, `hooks`, `lib` ou `utils`.
- Nenhuma cor/espaçamento hardcoded — tudo vem do `theme` via ThemeProvider.
- Datas chegam em ISO-8601 UTC e são convertidas para o fuso local só na exibição (`utils/format.ts`).
- Nos testes, request sem handler do MSW **falha o teste** (`onUnhandledRequest: 'error'`).

## Criando uma nova feature

1. Crie `src/features/<nome>/` com `components/`, `hooks/`, `services/`, `types/` e `index.ts`.
2. Tipos da API em `types/`, chamadas em `services/`, React Query em `hooks/`.
3. Exponha a API pública no `index.ts` (barrel) e monte a página em `pages/`.
4. Registre a rota em `routes/index.tsx` e o link no `Header`.
5. Adicione handlers do MSW em `src/mocks/handlers.ts` e escreva os testes junto do código.
