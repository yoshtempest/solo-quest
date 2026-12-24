import { createApp } from "./app.ts";
import { createMailer } from "./mail.ts";

const { RESEND_API_KEY, MAIL_FROM } = process.env;
const port = Number(process.env.PORT ?? 3000);

const server = createApp({
  database: process.env.DATABASE ?? "soloquest.sqlite",
  origins: (process.env.ALLOWED_ORIGINS ?? "http://localhost:5173,http://localhost:4173").split(","),
  trustProxy: process.env.TRUST_PROXY === "true",
  maxAttempts: Number(process.env.MAX_ATTEMPTS ?? 20),
  siteUrl: (process.env.SITE_URL ?? "http://localhost:5173").replace(/\/$/, ""),
  sendMail: RESEND_API_KEY && MAIL_FROM ? createMailer(RESEND_API_KEY, MAIL_FROM) : undefined,
});
server.listen(port, () => console.log(`Servidor de contas em http://localhost:${port}`));

// a hospedagem avisa antes de desligar: termina os pedidos em andamento e fecha o banco
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
    server.closeIdleConnections();
  });
}
