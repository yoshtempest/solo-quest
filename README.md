# SoloQuest

RPG de treino: cada exercício concluído na vida real é um golpe no inimigo. Vença o chefão do dia,
avance na campanha, suba de nível e melhore seus equipamentos.

**Jogar:** https://yoshtempest.github.io/solo-quest/

## O que tem no jogo

- **Chefão do dia:** sete chefões, um para cada dia da semana, em cinco dificuldades.
- **Campanha:** 4 capítulos com 12 batalhas, quatro modos e uma história.
- **Missões diárias e semanais**, com volume ajustado ao seu condicionamento.
- **Treino guiado:** contador de repetições, cronômetro e demonstração animada dos exercícios.
- **Evolução:** níveis, atributos, itens que podem ser melhorados, conquistas e histórico.
- **Aplicativo instalável:** funciona offline e pode lembrar você de treinar.

O progresso fica salvo no aparelho. No Perfil dá para baixar um backup ou, quando há um servidor de
contas, entrar e levar o progresso para outros aparelhos.

> Aqueça antes, descanse entre as séries e pare se sentir dor, tontura ou falta de ar.

## Rodar no computador

Precisa do Node 22.18 ou mais novo.

```bash
npm install
npm run dev      # o jogo, em http://localhost:5173
npm run server   # opcional: servidor de contas, em outro terminal
```

Instalação, uso offline e notificações só existem na versão de produção:

```bash
npm run build && npm run preview
```

## Testes

```bash
npm run check                    # lint, testes unitários e build
npx playwright install chromium  # só na primeira vez
npm run test:e2e                 # testes no navegador
```

## Publicação

Cada push na `main` que passa nos testes é publicado no GitHub Pages por
[`ci.yml`](.github/workflows/ci.yml). O Pages não roda servidor, então as contas ficam desligadas
até você hospedar o de `server/`:

1. Em uma hospedagem com Node e disco permanente, rode `node server/index.ts` com as variáveis abaixo.
2. No GitHub, em **Settings > Secrets and variables > Actions > Variables**, crie `VITE_API_URL` com
   o endereço HTTPS do servidor.
3. Rode o workflow de novo.

| Variável | Para que serve | Exemplo |
|---|---|---|
| `PORT` | Porta do servidor | `3000` |
| `DATABASE` | Arquivo do banco, no disco permanente | `/dados/soloquest.sqlite` |
| `ALLOWED_ORIGINS` | Sites que podem usar o servidor, separados por vírgula | `https://yoshtempest.github.io` |
| `TRUST_PROXY` | `true` se houver um proxy na frente, o comum em hospedagens | `true` |

Ainda não há recuperação de senha, porque ela depende de um serviço de e-mail.

## Tecnologias

React 19, TypeScript e Vite. O servidor usa só módulos do Node, com SQLite. O guia do código está em
[`AGENTS.md`](AGENTS.md).
