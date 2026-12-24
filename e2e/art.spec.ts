import { expect, test } from '@playwright/test'
import { complete, fixLuck, seed } from './helpers'

test('o mapa da campanha mostra os inimigos e cabe no desktop', async ({ page }) => {
  await seed(page, {
    fitness: 'intermediario',
    campaign: Object.fromEntries([...Array(48).keys()].map(i => [i, 1])),
    campaignScenes: ['Capítulo 4: O Trono Oco', 'Epílogo: A Mão Aberta'],
  })
  await page.goto('/campaign')
  await expect(page.getByRole('button', { name: /^12\. O Coletor/ }).locator('svg path').first()).toBeVisible()
  const overflow = await page.evaluate(() => {
    const root = document.scrollingElement!
    return [root.scrollWidth - root.clientWidth, root.scrollHeight - root.clientHeight]
  })
  expect(overflow).toEqual([0, 0])
  await page.screenshot({ path: 'test-results/mapa.png' })
  await page.goto('/campaign/48')
  await expect(page.getByText('O Coletor, Rei do Trono Oco')).toBeVisible()
  await page.screenshot({ path: 'test-results/coletor.png' })
})

test('os equipamentos aparecem no personagem', async ({ page }) => {
  await seed(page, {
    fitness: 'intermediario',
    inventory: { 'fim-do-inverno': 1, 'mascara-cinza': 1, 'cota-de-malha': 1, 'botas-gastas': 1, 'fita-da-lia': 1 },
    equipped: { arma: 'fim-do-inverno', cabeça: 'mascara-cinza', corpo: 'cota-de-malha', pés: 'botas-gastas', amuleto: 'fita-da-lia' },
  })
  await page.goto('/')
  await expect(page.locator('[data-slot]')).toHaveCount(5)
  await page.screenshot({ path: 'test-results/equipado.png' })
})

test('cada golpe anima o inimigo e mostra o dano', async ({ page }) => {
  await fixLuck(page)
  await seed(page, { fitness: 'intermediario' })
  await page.goto('/campaign/1')
  await expect(page.getByTestId('golpe')).toHaveCount(0)
  await complete(page, 0)
  await expect(page.getByTestId('golpe')).toHaveText('-33%')
  await page.screenshot({ path: 'test-results/golpe.png' })
})

test('o chefão do dia aparece em pixel art', async ({ page }) => {
  await seed(page, { fitness: 'intermediario' })
  await page.clock.setFixedTime(new Date(2026, 2, 15, 10)) // domingo: Musashi
  await page.goto('/boss')
  await expect(page.getByText('Musashi')).toBeVisible()
  await expect(page.locator('svg[shape-rendering="crispEdges"] path').first()).toBeVisible()
  await page.screenshot({ path: 'test-results/chefao.png' })
})
