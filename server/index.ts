import { createApp } from "./app.ts";
import { createMailer } from "./mail.ts";

const { RESEND_API_KEY, MAIL_FROM } = process.env;
const port = Number(process.env.PORT ?? 3000);

createApp({
  database: process.env.DATABASE ?? "soloquest.sqlite",
  origins: (process.env.ALLOWED_ORIGINS ?? "http://localhost:5173,http://localhost:4173").split(","),
  trustProxy: process.env.TRUST_PROXY === "true",
  maxAttempts: Number(process.env.MAX_ATTEMPTS ?? 20),
  siteUrl: (process.env.SITE_URL ?? "http://localhost:5173").replace(/\/$/, ""),
  sendMail: RESEND_API_KEY && MAIL_FROM ? createMailer(RESEND_API_KEY, MAIL_FROM) : undefined,
}).listen(port, () => console.log(`Servidor de contas em http://localhost:${port}`));
