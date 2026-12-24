import { expect, test } from '@playwright/test'
import { missions } from './helpers'

test('o condicionamento é perguntado uma vez e muda o volume', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /^Avançado/ }).click()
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
