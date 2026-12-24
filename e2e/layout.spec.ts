import { expect, test } from '@playwright/test'

const PAGES = [
  '/', '/boss', '/campaign/1', '/event', '/inventory', '/shop', '/history', '/friends', '/conquers', '/profile',
  '/missions/daily', '/missions/weekly', '/auth/login', '/auth/register', '/auth/forgot',
]

for (const [width, height] of [[1366, 650], [1920, 950], [390, 844]]) {
  test(`telas cabem em ${width}x${height}`, async ({ page }) => {
    const isDesktop = width >= 900
    await page.setViewportSize({ width, height })
    for (const path of PAGES) {
      await page.goto(path)
      await page.locator('#root > *').first().waitFor()
      const overflow = await page.evaluate(() => {
        const root = document.scrollingElement!
        return { x: root.scrollWidth - root.clientWidth, y: root.scrollHeight - root.clientHeight }
      })
      expect.soft(overflow.x, `scroll lateral em ${path}`).toBe(0)
      if (isDesktop) expect.soft(overflow.y, `scroll vertical em ${path}`).toBe(0)
    }
  })
}
