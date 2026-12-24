import { readFile } from 'node:fs/promises'
import { expect, test, type Page } from '@playwright/test'
import { saved, seed } from './helpers'

const at = (level: number) => ({ fitness: 'intermediario', xp: { level, currentXp: 0, availablePoints: 0 } })

async function signUp(page: Page, email: string) {
  await page.goto('/auth/register')
  await page.getByLabel('Nome').fill('Ana')
  await page.getByLabel('E-mail').fill(email)
  await page.getByLabel('Senha', { exact: true }).fill('senha-da-ana')
  await page.getByRole('button', { name: 'Criar conta' }).click()
}

async function signIn(page: Page, email: string) {
  await page.goto('/auth/login')
  await page.getByLabel('E-mail').fill(email)
  await page.getByLabel('Senha', { exact: true }).fill('senha-da-ana')
  await page.getByRole('button', { name: 'Entrar', exact: true }).click()
}

const synced = (page: Page) => expect.poll(async () => (await saved(page, 'sync'))?.version)

test('o progresso acompanha a conta entre aparelhos', async ({ page, browser }) => {
  const email = `sync-${Date.now()}@exemplo.com`
  await seed(page, at(7))
  await signUp(page, email)
  await synced(page).toBe(1)

  // aparelho novo: recebe o progresso sem perguntar
  const other = await (await browser.newContext()).newPage()
  await signIn(other, email)
  await expect(other.getByText('Nível: 07')).toBeVisible()
  await other.context().close()
})

test('com progresso nos dois lados, o jogador escolhe', async ({ page, browser }) => {
  const email = `conflito-${Date.now()}@exemplo.com`
  await seed(page, at(7))
  await signUp(page, email)
  await synced(page).toBe(1)

  const other = await (await browser.newContext()).newPage()
  await seed(other, at(3))
  await signIn(other, email)
  await expect(other.getByRole('button', { name: 'Deste aparelho (nível 3)' })).toBeVisible()
  // fechar sem escolher adia a pergunta e não mexe em nada
  await other.keyboard.press('Escape')
  await expect(other.getByRole('dialog')).toHaveCount(0)
  await expect(other.getByText('Nível: 03')).toBeVisible()
  await other.reload()
  await other.getByRole('button', { name: 'Da conta (nível 7)' }).click()
  await expect(other.getByText('Nível: 07')).toBeVisible()
  await other.context().close()
})

test('o backup em arquivo restaura o progresso', async ({ page }) => {
  await seed(page, at(9))
  await page.goto('/profile')
  await page.getByRole('button', { name: 'Backup do progresso' }).click()
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Baixar backup' }).click(),
  ])
  const file = await download.path()

  await page.evaluate(() => localStorage.removeItem('soloquest:xp'))
  await page.reload()
  await expect(page.getByText('Nível: 01')).toBeVisible()
  await page.getByRole('button', { name: 'Backup do progresso' }).click()
  const input = page.getByLabel('Restaurar um backup')
  await input.setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') })
  await expect(page.getByText('não é um backup do SoloQuest')).toBeVisible()
  await input.setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: await readFile(file) })
  await page.screenshot({ path: 'test-results/backup.png' })
  await page.getByRole('button', { name: 'Substituir meu progresso' }).click()
  await expect(page.getByText('Nível: 09')).toBeVisible()
})
