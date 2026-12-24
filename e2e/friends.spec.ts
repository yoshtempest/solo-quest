import { expect, test, type Browser } from '@playwright/test'
import { seed } from './helpers'
import { getTodayKey } from '../src/core/utils/date'

async function newPlayer(browser: Browser, name: string, xp: number) {
  const page = await (await browser.newContext()).newPage()
  const day = { missions: 1, reps: 10, seconds: 0, km: 0, xp }
  await seed(page, { fitness: 'intermediario', history: { [getTodayKey()]: day } })
  await page.goto('/auth/register')
  await page.getByLabel('Nome').fill(name)
  await page.getByLabel('E-mail').fill(`${name}-${Date.now()}@exemplo.com`.toLowerCase())
  await page.getByLabel('Senha', { exact: true }).fill('senha-de-teste')
  // o ranking usa o progresso salvo na conta: espera a primeira sincronização
  const synced = page.waitForResponse(response => response.url().endsWith('/progress') && response.request().method() === 'PUT')
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await synced
  await page.goto('/profile')
  await page.getByRole('button', { name: 'Amigos' }).click()
  return page
}

test('amigos se adicionam por código e comparam a semana', async ({ browser }) => {
  const [ana, bia] = await Promise.all([newPlayer(browser, 'Ana', 120), newPlayer(browser, 'Bia', 300)])
  const code = (await bia.getByRole('button', { name: /^Copiar código/ }).innerText()).trim()
  await ana.getByLabel('Código do amigo').fill(code)
  await ana.getByRole('button', { name: 'Pedir' }).click()
  await expect(ana.getByRole('button', { name: 'Cancelar pedido para Bia' })).toBeVisible()

  await bia.reload()
  await bia.getByRole('button', { name: 'Aceitar Ana' }).click()
  await expect(bia.getByRole('listitem')).toHaveText([/1ºBia.*300 XP/, /2ºAna.*120 XP/])
  await bia.screenshot({ path: 'test-results/amigos.png' })
  await ana.reload()
  await expect(ana.getByRole('listitem')).toHaveCount(2)
})
