import { expect, test } from '@playwright/test'
import { saved, seed } from './helpers'

test('os pontos de atributo são distribuídos pelo teclado', async ({ page }) => {
  await seed(page, { fitness: 'intermediario', xp: { level: 2, currentXp: 0, availablePoints: 1 } })
  await page.goto('/profile')
  const plus = page.getByRole('button', { name: 'Pôr um ponto em VIT' })
  const minus = page.getByRole('button', { name: 'Tirar um ponto de VIT' })
  await expect(minus).toBeDisabled()
  await plus.press('Enter')
  await expect(page.getByText('VIT: 02')).toBeVisible()
  await expect(plus).toBeDisabled()
  await minus.press('Space')
  await expect(page.getByText('VIT: 01')).toBeVisible()
  await plus.press('Enter')
  await page.getByRole('button', { name: 'Confirmar' }).press('Enter')
  expect(await saved(page, 'stats')).toMatchObject({ VIT: 2 })
  await page.screenshot({ path: 'test-results/perfil.png' })
})

test('voltar e mostrar a senha funcionam pelo teclado', async ({ page }) => {
  await seed(page, { fitness: 'intermediario' })
  await page.goto('/inventory')
  await page.getByRole('button', { name: 'Voltar para a Home' }).press('Enter')
  await expect(page).toHaveURL('/')
  await page.goto('/auth/login')
  await page.getByRole('button', { name: 'Mostrar senha' }).press('Enter')
  await expect(page.getByLabel('Senha', { exact: true })).toHaveAttribute('type', 'text')
  await page.screenshot({ path: 'test-results/login.png' })
})
