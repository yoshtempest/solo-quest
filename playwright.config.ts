import { defineConfig } from '@playwright/test'

const PORT = 4317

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
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    port: PORT,
  },
})
