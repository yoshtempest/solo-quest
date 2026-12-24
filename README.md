# SoloQuest

RPG de treino: cada exercício concluído na vida real é um golpe no inimigo. Vença o chefão do dia,
avance na campanha, suba de nível e melhore seus equipamentos.

**Jogar:** https://yoshtempest.github.io/solo-quest/

## O que tem no jogo

- **Chefão do dia:** sete chefões, um para cada dia da semana, em cinco dificuldades.
- **Campanha:** 4 capítulos com 12 batalhas, quatro modos e uma história.
- **Torre infinita:** andares sem fim para quem concluiu a campanha.
- **Eventos:** um chefão por semana e inimigos especiais em datas como Natal e Festa Junina.
- **Missões diárias e semanais**, com volume que acompanha seu condicionamento e sua evolução.
- **Treino guiado:** contador de repetições, cronômetros de exercício e de descanso, demonstração
  animada e troca dos exercícios que você não pode fazer.
- **Evolução:** níveis, atributos, habilidades, equipamentos, loja, conquistas e histórico.
- **Ofensiva com descanso:** marque até 3 dias da semana em que não treinar não quebra a sequência.
- **Aplicativo instalável:** funciona offline e pode lembrar você de treinar.
- **Com conta:** progresso em vários aparelhos, amigos com ranking da semana e lembrete na hora certa.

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
[`ci.yml`](.github/workflows/ci.yml). O Pages não roda servidor, então contas, amigos e lembrete na
hora certa ficam desligados até você hospedar o de `server/`:

1. Escolha uma hospedagem que aceite um `Dockerfile` e tenha **disco permanente**. Sem o disco, as
   contas somem a cada atualização. Use uma única instância, porque o banco é um arquivo.
2. Aponte a hospedagem para este repositório: ela usa o `Dockerfile` da raiz. Monte o disco em
   `/dados` e preencha as variáveis abaixo.
3. No GitHub, em **Settings > Secrets and variables > Actions > Variables**, crie `VITE_API_URL` com
   o endereço HTTPS do servidor.
4. Rode o workflow de novo.

Para testar a imagem no computador:

```bash
docker build -t soloquest .
docker run -p 3000:3000 -v soloquest:/dados soloquest
```

| Variável | Para que serve | Exemplo |
|---|---|---|
| `PORT` | Porta do servidor | `3000` |
| `DATABASE` | Arquivo do banco. O `Dockerfile` já define | `/dados/soloquest.sqlite` |
| `ALLOWED_ORIGINS` | Sites que podem usar o servidor, separados por vírgula | `https://yoshtempest.github.io` |
| `TRUST_PROXY` | `true` se houver um proxy na frente, o comum em hospedagens | `true` |
| `SITE_URL` | Endereço do jogo, usado nos e-mails e nos lembretes | `https://yoshtempest.github.io/solo-quest` |
| `RESEND_API_KEY` e `MAIL_FROM` | Opcionais: chave do [Resend](https://resend.com) e remetente, para recuperar senha por e-mail | `SoloQuest <conta@seudominio.com>` |
| `MAX_ATTEMPTS` | Opcional: tentativas de login por endereço a cada 15 minutos | `20` |

O banco guarda tudo, inclusive a chave dos lembretes: inclua `/dados` no backup da hospedagem.

## Tecnologias

React 19, TypeScript e Vite. O servidor usa só módulos do Node, com SQLite. O guia do código está em
[`AGENTS.md`](AGENTS.md).
