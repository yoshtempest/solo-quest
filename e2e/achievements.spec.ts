import { expect, test } from '@playwright/test'
import { complete, expectNotice, fixLuck, saved, seed } from './helpers'

test('vencer a primeira batalha libera a conquista, que não se perde', async ({ page }) => {
  await page.clock.install()
  await fixLuck(page)
  await seed(page, { fitness: 'intermediario' })
  await page.goto('/campaign/1')
  for (const index of [0, 1, 2]) await complete(page, index)
  await expectNotice(page, 'Conquista: Primeiro Passo!')
  expect(await saved(page, 'achievements')).toEqual(['primeira-batalha'])

  await page.evaluate(() => localStorage.removeItem('soloquest:campaign'))
  await page.goto('/conquers')
  await expect(page.getByRole('listitem').filter({ hasText: 'Primeiro Passo' })).toHaveAttribute('data-earned', 'true')
  await page.screenshot({ path: 'test-results/conquistas.png' })
})

test('quem já jogava ganha as conquistas sem uma fila de avisos', async ({ page }) => {
  await seed(page, { fitness: 'intermediario', xp: { level: 50, currentXp: 0, availablePoints: 0 } })
  await page.goto('/')
  await expect(page.getByText('Você já tem 2 conquistas')).toBeVisible()
  await expect(page.getByRole('status')).toHaveCount(0)
})

test('a aba de chefões cabe na tela', async ({ page }) => {
  await page.goto('/conquers')
  await page.getByRole('button', { name: 'Chefões' }).click()
  await expect(page.getByText('Derrote Bruce')).toBeVisible()
  const overflow = await page.evaluate(() => {
    const root = document.scrollingElement!
    return [root.scrollWidth - root.clientWidth, root.scrollHeight - root.clientHeight]
  })
  expect(overflow).toEqual([0, 0])
})

test('subir de nível tem comemoração, sem travar a tela', async ({ page }) => {
  await fixLuck(page)
  await page.clock.install()
  await seed(page, { fitness: 'intermediario' })
  await page.goto('/campaign/1')
  for (const index of [0, 1, 2]) await complete(page, index)
  await expectNotice(page, 'Você subiu para o nível')
  await expect(page.getByText('Subiu de nível!')).toBeVisible()
  await page.screenshot({ path: 'test-results/nivel.png' })
  await page.getByRole('button', { name: 'Voltar para a campanha' }).click()
  await expect(page).toHaveURL('/campaign')
})
