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

test('excluir a conta pede a senha e mantém o progresso do aparelho', async ({ page }) => {
  await seed(page, { fitness: 'intermediario', xp: { level: 7, currentXp: 0, availablePoints: 0 } })
  const email = `bia-${Date.now()}@exemplo.com`
  await page.goto('/auth/register')
  await page.getByLabel('Nome').fill('Bia')
  await page.getByLabel('E-mail').fill(email)
  await page.getByLabel('Senha', { exact: true }).fill('senha-da-bia')
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await expect(page.getByRole('heading', { name: 'Bia' })).toBeVisible()

  await page.goto('/profile')
  await page.screenshot({ path: 'test-results/perfil-conta.png' })
  await page.getByRole('button', { name: 'Excluir conta' }).click()
  const password = page.getByRole('dialog').getByLabel('Senha', { exact: true })
  await password.fill('senha-errada')
  await page.getByRole('button', { name: 'Excluir para sempre' }).click()
  await expect(page.getByRole('alert')).toHaveText('Senha incorreta')
  await password.fill('senha-da-bia')
  await page.getByRole('button', { name: 'Excluir para sempre' }).click()
  await expect(page.getByRole('button', { name: 'Entrar na conta' })).toBeVisible()
  await expect(page.getByText('Nível: 07')).toBeVisible()
})

test('recuperar a senha: o link leva à tela de senha nova', async ({ page }) => {
  await seed(page, { fitness: 'intermediario' })
  await page.goto('/auth/login')
  await page.getByRole('link', { name: 'Esqueci minha senha' }).click()
  await page.getByLabel('E-mail').fill('ana@exemplo.com')
  await page.getByRole('button', { name: 'Enviar link' }).click()
  // o servidor dos testes não tem serviço de e-mail
  await expect(page.getByRole('alert')).toContainText('ainda não envia e-mails')

  await page.goto('/auth/reset#token-invalido')
  await page.getByLabel('Senha', { exact: true }).fill('senha-nova-da-ana')
  await page.getByRole('button', { name: 'Salvar senha' }).click()
  await expect(page.getByRole('alert')).toContainText('Este link venceu')
})
