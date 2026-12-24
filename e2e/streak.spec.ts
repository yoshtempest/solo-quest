import { expect, test } from '@playwright/test'
import { seed } from './helpers'

// 2026-03-13 é uma sexta; o último treino foi na terça
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 2, 13, 10))
  await seed(page, { fitness: 'intermediario' })
  await page.addInitScript(() => {
    localStorage.setItem('offensiveDays', '5')
    localStorage.setItem('lastXpDate', '2026-03-10')
  })
})

test('a ofensiva perdida aparece zerada na hora', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Ofensiva: 0')).toBeVisible()
})
