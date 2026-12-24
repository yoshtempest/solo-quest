import { expect, test } from '@playwright/test'

test('a demonstração abre e fecha pelo teclado', async ({ page }) => {
  await page.goto('/campaign/1')
  await page.getByRole('button', { name: 'Ver como fazer: Flexão' }).press('Enter')
  await expect(page.getByRole('img', { name: 'Movimento: Flexão' })).toBeVisible()
  await expect(page.getByRole('dialog')).toContainText('descanse cerca de 60 segundos')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})
