import { expect, test } from '@playwright/test'
import { seed } from './helpers'

test('a demonstração abre e fecha pelo teclado', async ({ page }) => {
  await page.goto('/campaign/1')
  await page.getByRole('button', { name: 'Ver como fazer: Flexão' }).press('Enter')
  await expect(page.getByRole('img', { name: 'Movimento: Flexão' })).toBeVisible()
  await expect(page.getByRole('dialog')).toContainText('descanse cerca de 60 segundos')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('a troca de exercício vale em todas as telas e pode ser desfeita', async ({ page }) => {
  await seed(page, { fitness: 'intermediario', campaign: { 0: 1, 1: 1, 2: 1, 3: 1 } })
  await page.goto('/campaign/1')
  await page.getByRole('button', { name: 'Ver como fazer: Flexão' }).click()
  await page.getByRole('button', { name: 'Flexão na parede' }).click()
  await page.keyboard.press('Escape')
  await page.goto('/campaign/3') // originalmente, flexão aberta
  await page.getByRole('button', { name: 'Ver como fazer: Flexão na parede' }).click()
  await page.screenshot({ path: 'test-results/troca.png' })
  await page.getByRole('button', { name: 'Voltar ao original' }).click()
  await expect(page.getByRole('heading', { name: 'Flexão aberta' }).first()).toBeVisible()
})
