import { expect, test } from '@playwright/test'
import { seed } from './helpers'

test('cadastra, continua na conta ao recarregar, sai e entra de novo', async ({ page }) => {
  await seed(page, { fitness: 'intermediario' })
  const email = `ana-${Date.now()}@exemplo.com`
  await page.goto('/auth/register')
  await page.getByLabel('Nome').fill('Ana')
  await page.getByLabel('E-mail').fill(email)
  await page.getByLabel('Senha', { exact: true }).fill('senha-da-ana')
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await expect(page.getByRole('heading', { name: 'Ana' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Ana' })).toBeVisible()

  await page.goto('/profile')
  await page.getByRole('button', { name: 'Sair da conta' }).click()
  await page.getByRole('button', { name: 'Entrar na conta' }).click()
  await page.getByLabel('E-mail').fill(email)
  await page.getByLabel('Senha', { exact: true }).fill('senha-errada')
  await page.getByRole('button', { name: 'Entrar', exact: true }).click()
  await expect(page.getByRole('alert')).toHaveText('E-mail ou senha inválidos')
  await page.getByLabel('Senha', { exact: true }).fill('senha-da-ana')
  await page.getByRole('button', { name: 'Entrar', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Ana' })).toBeVisible()
})
