import { createApp } from "./app.ts";

const port = Number(process.env.PORT ?? 3000);

createApp({
  database: process.env.DATABASE ?? "soloquest.sqlite",
  origins: (process.env.ALLOWED_ORIGINS ?? "http://localhost:5173,http://localhost:4173").split(","),
  trustProxy: process.env.TRUST_PROXY === "true",
}).listen(port, () => console.log(`Servidor de contas em http://localhost:${port}`));
