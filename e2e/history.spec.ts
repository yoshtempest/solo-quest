import { expect, test } from '@playwright/test'
import { saved, seed } from './helpers'

test('um treino feito fora do jogo entra no histórico, com XP uma vez por dia', async ({ page }) => {
  await seed(page, { fitness: 'intermediario' })
  await page.goto('/history')
  for (const amount of ['5.5', '2']) {
    await page.getByRole('button', { name: 'Registrar treino' }).click()
    await page.getByLabel('O que registrar').selectOption('km')
    await page.getByLabel('Quantidade').fill(amount)
    await page.getByRole('button', { name: 'Registrar', exact: true }).click()
  }
  await expect(page.getByLabel('Calendário de treinos')).toContainText('2 missões · 7,5 km · 10 XP')
  expect((await saved(page, 'xp')).level).toBe(2)
})
