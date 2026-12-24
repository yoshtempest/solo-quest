import { expect, test } from '@playwright/test'
import { seed } from './helpers'

test('o descanso conta no cabeçalho, segue em outra tela e termina sozinho', async ({ page }) => {
  await seed(page, { fitness: 'intermediario' })
  await page.clock.install()
  await page.goto('/')
  await page.getByRole('button', { name: 'Descansar entre séries' }).click()
  await page.getByRole('button', { name: '60 segundos' }).click()
  await page.getByRole('button', { name: 'Campanha' }).click()
  await page.clock.runFor(20_000)
  await expect(page.getByRole('button', { name: /^Parar descanso/ })).toHaveText('0:40')
  await page.clock.runFor(41_000)
  await expect(page.getByRole('button', { name: 'Descansar entre séries' })).toBeVisible()
})
