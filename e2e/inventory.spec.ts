import { expect, test } from '@playwright/test'
import { saved, seed } from './helpers'

test('cópias repetidas melhoram o equipamento em uso', async ({ page }) => {
  await seed(page, {
    fitness: 'intermediario',
    inventory: { 'coroa-oca': 3 },
    equipped: { cabeça: 'coroa-oca' },
  })
  await page.goto('/inventory')
  await expect(page.getByText('Vida 150 · Defesa 6')).toBeVisible()
  await page.getByRole('button', { name: 'Melhorar Coroa Oca para +1: gasta 1 cópia' }).click()
  await expect(page.getByText('Vida 160 · Defesa 7')).toBeVisible()
  // sobrou uma cópia, e o próximo nível pede duas
  await expect(page.getByRole('button', { name: /^Melhorar Coroa Oca para \+2/ })).toBeDisabled()
  expect(await saved(page, 'inventory')).toEqual({ 'coroa-oca': 2 })
})

test('o inventário completo cabe no desktop', async ({ page }) => {
  const ids = [
    'pocao', 'pocao-grande', 'elixir', 'faca-cega', 'machado-do-pai', 'laminas-gemeas', 'fim-do-inverno',
    'capuz', 'elmo-de-ferro', 'mascara-cinza', 'coroa-oca', 'gibao', 'cota-de-malha', 'placas-negras',
    'couraca-do-juramento', 'botas-gastas', 'botas-do-batedor', 'passo-do-vento', 'medalha',
    'pedra-de-helena', 'fita-da-lia',
  ]
  await seed(page, {
    inventory: Object.fromEntries(ids.map(id => [id, 12])),
    upgrades: Object.fromEntries(ids.map(id => [id, 4])),
  })
  await page.goto('/inventory')
  await page.getByText('Fita da Lia').waitFor()
  const overflow = await page.evaluate(() => {
    const root = document.scrollingElement!
    return [root.scrollWidth - root.clientWidth, root.scrollHeight - root.clientHeight]
  })
  await page.screenshot({ path: 'test-results/inventario.png', fullPage: true })
  expect(overflow).toEqual([0, 0])
})

test('cópias vendidas pagam poções, e a última cópia não é vendida', async ({ page }) => {
  await seed(page, { fitness: 'intermediario', inventory: { capuz: 4 } })
  await page.goto('/inventory')
  await page.getByRole('button', { name: 'Loja' }).click()
  const buy = page.getByRole('button', { name: 'Comprar Poção de Vida por 30 moedas' })
  await expect(buy).toBeDisabled()
  const sell = page.getByRole('button', { name: 'Vender Capuz de Viajante por 10 moedas' })
  for (let i = 0; i < 3; i++) await sell.click()
  await expect(sell).toHaveCount(0)
  await buy.click()
  await expect(page.getByLabel('0 moedas', { exact: true })).toBeVisible()
  expect(await saved(page, 'inventory')).toEqual({ capuz: 1, pocao: 1 })
})
