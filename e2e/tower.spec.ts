import { expect, test } from '@playwright/test'
import { complete, expectNotice, fixLuck, saved, seed } from './helpers'

const campaign = Object.fromEntries([...Array(48).keys()].map(i => [i, 1]))
const campaignScenes = ['Capítulo 4: O Trono Oco', 'Epílogo: A Mão Aberta']

test('a torre só abre depois da campanha', async ({ page }) => {
  await seed(page, { fitness: 'intermediario' })
  await page.goto('/tower')
  await expect(page).toHaveURL('/campaign')
  await page.getByRole('button', { name: 'Pular' }).click()
  await expect(page.getByRole('button', { name: 'Torre infinita' })).toBeDisabled()
})

test('vencer sobe um andar, e a recompensa sai só em andares inéditos', async ({ page }) => {
  await fixLuck(page)
  await page.clock.install()
  await seed(page, { fitness: 'intermediario', campaign, campaignScenes, xp: { level: 40, currentXp: 0, availablePoints: 0 }, tower: { floor: 11, best: 11 } })
  await page.goto('/campaign')
  await page.getByRole('button', { name: 'Torre infinita' }).click()
  await expect(page.getByRole('heading', { name: 'Torre: andar 11' })).toBeVisible()
  await page.screenshot({ path: 'test-results/torre.png' })
  for (const index of [0, 1, 2]) await complete(page, index)
  await page.getByRole('button', { name: 'Próximo andar' }).click()
  await expect(page.getByRole('heading', { name: 'Torre: andar 12' })).toBeVisible()
  expect(await saved(page, 'coins') ?? 0).toBe(0)

  for (const index of [0, 1, 2]) await complete(page, index)
  await expectNotice(page, 'Andar 12 vencido!')
  expect(await saved(page, 'coins')).toBe(15)
  expect(await saved(page, 'tower')).toEqual({ floor: 13, best: 12 })
})

test('cair volta ao começo do trecho e mantém o recorde', async ({ page }) => {
  await fixLuck(page)
  await seed(page, { fitness: 'intermediario', campaign, campaignScenes, tower: { floor: 35, best: 34 } })
  await page.goto('/tower')
  await complete(page, 0)
  await page.getByRole('button', { name: 'Levantar e tentar de novo' }).click()
  await expect(page.getByRole('heading', { name: 'Torre: andar 31' })).toBeVisible()
  await expect(page.getByText('Recorde: andar 34')).toBeVisible()
  expect(await saved(page, 'tower')).toEqual({ floor: 31, best: 34 })
})
