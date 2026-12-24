# SoloQuest: guia para agentes

RPG de treino em React 19 + TypeScript + Vite. Cada exercício concluído é um golpe no inimigo.
A interface, os textos e os commits são em **português do Brasil**.

## Fluxo de trabalho

- Trabalhe **direto na `main`**. Não crie branches nem pull requests, a menos que peçam.
- Um commit por funcionalidade ou correção, com prefixo `new:`, `fix:`, `test:` ou `docs:`.
- Antes de cada commit: `npm run check`. Antes de cada push: também `npm run test:e2e`.
- Corrija erros antigos que encontrar pelo caminho, em commit separado.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Desenvolvimento. O PWA (instalar, offline, notificações) fica **desligado** aqui |
| `npm run build && npm run preview` | Versão de produção, com PWA |
| `npm run server` | Servidor de contas em `localhost:3000` (Node 22.18+, banco em `soloquest.sqlite`) |
| `npm run check` | Lint, testes unitários e build |
| `npm test` | Só os testes unitários (Vitest, `src/**/*.test.ts`) |
| `npm run test:e2e` | Testes no navegador (Playwright, `e2e/`), contra o build de produção |

## Onde fica cada coisa

- `src/core/constants`: dados do jogo (chefões, missões, campanha, itens). Balanceamento mora aqui.
- `src/core/utils`: regras puras, sem React. Regra nova entra aqui, com teste.
- `src/hooks`: estado e regras ligadas ao React. `src/contexts`: só os Providers.
- `src/services`: navegador e rede (som, instalação, lembrete, API).
- `src/pages` e `src/components`: telas. Estilo em `styles.module.css` ao lado do componente.
- `src/sw.js`: service worker. Só importa por caminho relativo.
- `server`: contas, progresso, amigos e lembretes, só com módulos do Node. Rotas em `app.ts`, e-mail em
  `mail.ts`, notificações em `push.ts`, testes em `app.test.ts`. O `Dockerfile` publica só ele.

## Convenções e armadilhas

- **Estado salvo:** use `usePersistentState(nome, inicial)`, que grava em `soloquest:<nome>`.
  Quem já joga tem dados salvos: campo novo precisa funcionar quando estiver ausente.
- **Campo novo de progresso** precisa entrar em `core/utils/sync.ts`; sem isso ele não vai para a
  conta nem para o backup.
- **Estado compartilhado entre telas** vai em Context. Chamar o mesmo hook persistente em dois
  componentes cria duas cópias que não se atualizam.
- **Contexto e hook em arquivos separados** (`contexts/X.tsx` e `hooks/useX.ts`), exigência do
  `react-refresh/only-export-components`.
- **Imagens:** sempre `import`. Caminho `/src/assets/...` funciona no dev e quebra no build.
- **Endereços:** o app publicado fica em `/solo-quest/`. Use `ROUTES` com o roteador, ou
  `import.meta.env.BASE_URL`; um caminho fixo como `/icone.png` quebra lá.
- **Pixel art:** uma letra por pixel, em `campaign/sprites.ts`, `bosses/sprites.ts`, `events/sprites.ts` e
  `gear.ts` (um desenho por equipamento).
- **Luta nova** usa o componente `Duel` e `prepareMissions()`, que aplica as trocas de exercício e o volume.
- **Fontes** têm só o alfabeto latino, para o app ficar leve. Outro alfabeto exige gerar o `.woff2` de novo.
- **Datas:** use `getTodayKey()`, no fuso do jogador. `toISOString()` vira o dia às 21h no Brasil.
- **Avisos nos testes:** ficam 3s na tela. Use `page.clock.install()` com `expectNotice()`.
- **React Compiler** está ligado: não precisa de `useMemo`/`useCallback` por desempenho.
- **Layout:** celular primeiro; o desktop começa em `@media (min-width: 900px)`. No desktop as telas
  devem caber sem scroll (exceto a história). Nunca use `100vw`: ele inclui a barra de rolagem.
- **Cores:** use as variáveis de `globals.css` e confira os dois temas.
