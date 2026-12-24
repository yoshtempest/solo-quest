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

test('os dias de descanso marcados mantêm a ofensiva, com no máximo três', async ({ page }) => {
  await seed(page, { rest: { days: [3] } })
  await page.goto('/profile')
  await page.getByRole('button', { name: 'Dias de descanso' }).click()
  await page.getByRole('button', { name: 'Sábado' }).click()
  await page.getByRole('button', { name: 'Domingo' }).click()
  await expect(page.getByRole('button', { name: 'Segunda' })).toBeDisabled()
  await expect(page.getByRole('button', { name: 'Quarta' })).toHaveAttribute('aria-pressed', 'true')
})

test('com quarta e quinta de descanso, a ofensiva de terça vale na sexta', async ({ page }) => {
  await seed(page, { rest: { days: [3, 4] } })
  await page.goto('/')
  await expect(page.getByText('Ofensiva: 5')).toBeVisible()
})
