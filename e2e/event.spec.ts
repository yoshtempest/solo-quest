import { expect, test } from '@playwright/test'
import { complete, expectNotice, fixLuck, missions, saved, seed } from './helpers'

test('vencer o evento dá a recompensa uma vez por edição', async ({ page }) => {
  await fixLuck(page)
  await page.clock.install({ time: new Date(2026, 11, 24, 10) })
  await seed(page, { fitness: 'intermediario' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Evento: Krampus' }).click()
  await expect(page.getByRole('heading', { name: 'Natal' })).toBeVisible()
  await expect(page.getByText('Até 31 de dezembro')).toBeVisible()
  await page.screenshot({ path: 'test-results/evento.png' })

  await page.getByRole('button', { name: /^Guarda/ }).click()
  for (const index of [0, 1, 2]) await complete(page, index)
  await expectNotice(page, 'Krampus foi derrotado! +300xp e 100 moedas')
  await expect(page.getByText('Recompensa recebida')).toBeVisible()
  expect(await saved(page, 'eventsWon')).toEqual(['natal-2026'])
  expect(Object.values(await saved(page, 'inventory'))).toEqual([1])

  await page.reload()
  await expect(missions(page).first()).toHaveAttribute('data-done', 'false')
  await expect(page.getByText(/^Treino livre/)).toBeVisible()
  expect(await saved(page, 'coins')).toBe(100)
})
