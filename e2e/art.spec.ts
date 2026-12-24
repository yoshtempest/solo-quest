import { expect, test } from '@playwright/test'
import { seed } from './helpers'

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
