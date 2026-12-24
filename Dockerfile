# Servidor de contas. O jogo em si é publicado pelo GitHub Pages.
FROM node:22-slim
WORKDIR /app
COPY package.json ./
COPY server ./server
ENV NODE_ENV=production DATABASE=/dados/soloquest.sqlite
# monte aqui o disco permanente: sem ele, as contas somem a cada atualização
RUN mkdir /dados
VOLUME /dados
EXPOSE 3000
CMD ["node", "server/index.ts"]
