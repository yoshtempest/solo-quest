import { expect, test } from '@playwright/test'

test('abre offline, inclusive em rotas internas', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await context.setOffline(true)
  await page.goto('/campaign/1')
  await expect(page.getByText('Capítulo 1 - Batalha 1')).toBeVisible()
})
