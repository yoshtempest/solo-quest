import { expect, test } from '@playwright/test'
import { seed } from './helpers'

test('com conta, o servidor lembra na hora e o aviso aparece com o app fechado', async ({ page, context, baseURL }) => {
  await context.grantPermissions(['notifications'])
  // o Chromium dos testes não fala com o serviço de notificações do Google: só a inscrição é simulada
  await page.addInitScript(() => {
    let subscription: object | null = null
    const endpoint = `https://fcm.googleapis.com/fcm/send/teste-${Math.random()}`
    PushManager.prototype.getSubscription = async () => subscription as PushSubscription | null
    PushManager.prototype.subscribe = async options => {
      const { buffer } = options!.applicationServerKey as Uint8Array
      subscription = { endpoint, options: { applicationServerKey: buffer }, unsubscribe: async () => (subscription = null, true) }
      return subscription as PushSubscription
    }
  })
  await seed(page, { fitness: 'intermediario' })
  await page.goto('/auth/register')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await page.getByLabel('Nome').fill('Ana')
  await page.getByLabel('E-mail').fill(`lembrete-${Date.now()}@exemplo.com`)
  await page.getByLabel('Senha', { exact: true }).fill('senha-da-ana')
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await expect(page.getByRole('heading', { name: 'Ana' })).toBeVisible()

  await page.getByRole('button', { name: 'Perfil' }).click()
  const scheduled = page.waitForResponse(response => response.request().method() === 'PUT' && response.url().endsWith('/reminder'))
  await page.getByRole('button', { name: 'Ativar lembrete diário' }).click()
  expect((await scheduled).status()).toBe(204)
  await expect(page.getByText('Chega na hora mesmo com o app fechado')).toBeVisible()
  await page.screenshot({ path: 'test-results/lembrete.png' })

  // o navegador sem tela nega toda notificação: guarda o que o service worker tentou mostrar
  const worker = context.serviceWorkers()[0]
  await worker.evaluate(() => {
    const scope = self as unknown as { shown: string[]; registration: ServiceWorkerRegistration }
    scope.shown = []
    scope.registration.showNotification = async title => void scope.shown.push(title)
  })
  // entrega um aviso vazio ao service worker, como o navegador faria
  const devtools = await context.newCDPSession(page)
  const registrationId = new Promise<string>(resolve => {
    devtools.on('ServiceWorker.workerRegistrationUpdated', ({ registrations }) => {
      if (registrations[0]) resolve(registrations[0].registrationId)
    })
  })
  await devtools.send('ServiceWorker.enable')
  await devtools.send('ServiceWorker.deliverPushMessage', { origin: baseURL!, registrationId: await registrationId, data: '' })
  await expect.poll(() => worker.evaluate(() => (self as unknown as { shown: string[] }).shown))
    .toEqual([expect.stringContaining('está esperando')])

  await page.getByRole('button', { name: 'Desativar lembrete' }).click()
  await expect(page.getByRole('button', { name: 'Ativar lembrete diário' })).toBeVisible()
})
