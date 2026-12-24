import { defineConfig } from '@playwright/test'

const PORT = 4317
const API_PORT = 4318

export default defineConfig({
  testDir: 'e2e',
  // poucos navegadores ao mesmo tempo, para não pesar na máquina
  workers: 3,
  fullyParallel: true,
  timeout: 20_000,
  use: {
    baseURL: `http://localhost:${PORT}`,
    viewport: { width: 1366, height: 650 },
    // mostra as barras de rolagem: escondidas, elas disfarçam scroll lateral
    launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] },
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
      port: PORT,
      env: { VITE_API_URL: `http://localhost:${API_PORT}` },
    },
    {
      command: 'node server/index.ts',
      port: API_PORT,
      // cada execução começa com um banco vazio, só na memória, e todos os testes têm o mesmo endereço
      env: {
        PORT: String(API_PORT),
        DATABASE: ':memory:',
        ALLOWED_ORIGINS: `http://localhost:${PORT}`,
        MAX_ATTEMPTS: '1000',
      },
    },
  ],
})
