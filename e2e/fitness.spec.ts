import { expect, test } from '@playwright/test'
import { missions, seed } from './helpers'

test('o condicionamento é perguntado uma vez e muda o volume', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /^Avançado/ }).click()
  // quem está começando vê o tutorial, uma vez
  await page.getByRole('button', { name: 'Continuar' }).click()
  for (let i = 0; i < 2; i++) await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Começar' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Campanha' })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.goto('/missions/weekly')
  await expect(missions(page).filter({ hasText: 'Agachamento' })).toContainText('0/80 rep')

  await page.goto('/profile')
  await page.getByRole('button', { name: 'Condicionamento' }).click()
  await page.getByRole('button', { name: /^Iniciante/ }).click()
  await page.goto('/missions/weekly')
  await expect(missions(page).filter({ hasText: 'Agachamento' })).toContainText('0/25 rep')
})

test('depois de 20 missões, o jogador pode aumentar o volume', async ({ page }) => {
  const day = { missions: 20, reps: 0, seconds: 0, km: 0, xp: 0 }
  await seed(page, { fitness: 'avancado', history: { '2026-01-05': day } })
  await page.goto('/')
  await page.getByRole('button', { name: /^Fácil/ }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.goto('/missions/weekly')
  await expect(missions(page).filter({ hasText: 'Agachamento' })).toContainText('0/90 rep')
})
