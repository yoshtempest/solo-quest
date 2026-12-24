import { expect, test } from '@playwright/test'
import { complete, expectNotice, fixLuck, missions, saved, seed } from './helpers'

const hp = (page: import('@playwright/test').Page) => page.getByRole('progressbar', { name: 'Sua vida' })

test.beforeEach(async ({ page }) => {
  await fixLuck(page)
  await seed(page, { fitness: 'intermediario' })
})

test('vencer dá recompensa só uma vez por dia', async ({ page }) => {
  await page.clock.install()
  await page.goto('/campaign/1')
  await complete(page, 0)
  await expect(hp(page)).toHaveAttribute('aria-valuenow', '92')
  await complete(page, 1)
  await complete(page, 2)
  await expectNotice(page, 'Rato de Pira foi derrotado! +20xp')
  const first = await saved(page, 'xp')

  await page.goto('/campaign/1')
  await page.getByRole('button', { name: 'Fácil' }).click()
  await expect(page.getByText('Treino livre')).toBeVisible()
  for (const index of [0, 1, 2]) await complete(page, index)
  await expectNotice(page, 'A recompensa de hoje já é sua')
  expect(await saved(page, 'xp')).toEqual(first)

  // o treino livre conta no histórico, mesmo sem XP
  await page.goto('/history')
  await expect(page.getByLabel('Missões por semana').locator('> small')).toContainText('6 missões')
  await expect(page.getByLabel('Missões por semana').locator('> small')).toContainText('20 XP')
})

test('a luta continua de onde parou depois de recarregar', async ({ page }) => {
  await page.goto('/campaign/1')
  await complete(page, 0)
  await missions(page).nth(1).getByRole('button', { name: /^Somar/ }).click()
  await page.reload()
  await expect(page.getByText('Você voltou à luta de onde parou')).toBeVisible()
  await expect(hp(page)).toHaveAttribute('aria-valuenow', '92')
  await expect(missions(page).nth(0)).toHaveAttribute('data-done', 'true')
  await expect(missions(page).nth(1)).toContainText('00:10/00:30')
})

test('sem vida, o jogador cai e pode recomeçar', async ({ page }) => {
  await seed(page, { campaign: Object.fromEntries([...Array(48).keys()].map(i => [i, 4])) })
  await page.goto('/campaign/47')
  await complete(page, 0)
  await expect(page.getByText('derrubou você')).toBeVisible()
  await expect(missions(page).nth(1).getByRole('button', { name: /^Somar/ }).first()).toBeDisabled()
  await page.getByRole('button', { name: 'Levantar e tentar de novo' }).click()
  await expect(hp(page)).toHaveAttribute('aria-valuenow', '100')
})

test('o cronômetro conta, pausa e conclui a missão', async ({ page }) => {
  await page.clock.install()
  await page.goto('/campaign/1')
  const plank = missions(page).nth(1)
  await plank.getByRole('button', { name: /Iniciar cronômetro/ }).click()
  await page.clock.runFor(12_000)
  await expect(plank).toContainText('00:12/00:30')
  await plank.getByRole('button', { name: /Pausar cronômetro/ }).click()
  await page.clock.runFor(10_000)
  await expect(plank).toContainText('00:12/00:30')
  await plank.getByRole('button', { name: /Iniciar cronômetro/ }).click()
  await page.clock.runFor(19_000)
  await expect(plank).toHaveAttribute('data-done', 'true')
})

test('a tela fica ligada enquanto o cronômetro roda', async ({ page }) => {
  await page.addInitScript(() => {
    const state = { held: 0 }
    Object.assign(window, { wakeState: state })
    Object.defineProperty(navigator, 'wakeLock', {
      value: { request: async () => { state.held++; return { release: async () => { state.held-- } } } },
    })
  })
  const held = () => page.evaluate(() => (window as unknown as { wakeState: { held: number } }).wakeState.held)
  await page.goto('/campaign/1')
  await missions(page).nth(1).getByRole('button', { name: /Iniciar cronômetro/ }).click()
  await expect.poll(held).toBe(1)
  await missions(page).nth(1).getByRole('button', { name: /Pausar cronômetro/ }).click()
  await expect.poll(held).toBe(0)
})

test('só uma habilidade por luta: a guarda corta o dano e o golpe especial evita', async ({ page }) => {
  await page.goto('/campaign/1')
  const skills = page.getByRole('group', { name: /^Habilidades/ })
  await expect(skills.getByRole('button', { name: /^Fôlego/ })).toBeDisabled()
  await skills.getByRole('button', { name: /^Guarda/ }).click()
  await expect(skills).toHaveCount(0)
  await complete(page, 0)
  await expect(hp(page)).toHaveAttribute('aria-valuenow', '96')

  await seed(page, { campaign: { 0: 1 } })
  await page.goto('/campaign/2')
  await skills.getByRole('button', { name: /^Golpe especial/ }).click()
  await complete(page, 0)
  await expect(page.getByText('Golpe crítico!')).toBeVisible()
  await expect(hp(page)).toHaveAttribute('aria-valuenow', '100')
  await complete(page, 1)
  await expect(hp(page)).not.toHaveAttribute('aria-valuenow', '100')
})

test('a luta com poções e habilidades cabe no desktop', async ({ page }) => {
  await seed(page, { inventory: { pocao: 2, 'pocao-grande': 1, elixir: 1 }, campaign: { 0: 1 } })
  for (const path of ['/campaign/1', '/boss']) {
    await page.goto(path)
    await page.getByRole('group', { name: /^Habilidades/ }).waitFor()
    expect(await page.evaluate(() => document.scrollingElement!.scrollHeight - innerHeight), path).toBeLessThanOrEqual(0)
  }
  await page.screenshot({ path: 'test-results/habilidades.png' })
})
