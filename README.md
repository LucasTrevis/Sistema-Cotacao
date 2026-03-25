# Sistema de Cotação de moedas

Uma coleção de utilitários e componentes React/Next.js criada para consumo em projetos internos. Este README explica a estrutura do projeto, como rodar localmente, tecnologias usadas e como estender/usar os componentes.

---

**Visão geral**

- Projeto baseado em Next.js (App Router) com componentes reutilizáveis para consultas de cotações (`Cotacao`) e utilitários de UI.
- Estrutura pensada para facilitar integração com outras aplicações e uso como pacote interno.

---

**Principais funcionalidades**

- Componentes UI simples: `Button`, `Loader`, `Table`, `Cabecalho`.
- Componente de domínio `Cotacao` (ex.: exibe cotações, busca via hook `useGetCotacao`).
- Serviço de API genérico em `services/api.ts` para centralizar chamadas.

---

**Estrutura do projeto (resumida)**

- `app/` — rotas/pages do Next.js (entry points).
- `components/` — componentes React reutilizáveis.
	- `Cotacao/` — componente `Cotacao.tsx` e subcomponentes relacionados.
	- `ui/` — componentes de interface (`Button.tsx`, `Loader.tsx`, `Table.tsx`).
- `hooks/` — hooks customizados (ex.: `useGetCotacao.ts`).
- `interfaces/` — tipos e interfaces TypeScript (ex.: `Cotacao.ts`).
- `services/` — wrapper de chamadas HTTP (`api.ts`).
- `public/` — assets públicos.

---

**Tecnologias utilizadas**

- Next.js (App Router)
- React 18+
- TypeScript
- Tailwind
- Ferramentas de empacotamento/gerenciamento: `yarn`

---

Instalação e execução

Pré-requisitos:

- Node.js v16+ (recomendado v18+)
- yarn

Passos rápidos:

1. Instale dependências

```bash
yarn install
```

2. Rodar em desenvolvimento

```bash

yarn dev
```


