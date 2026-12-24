import type { Page } from '@playwright/test'

/** Grava o progresso antes de o app abrir. As chaves são as de usePersistentState. */
export async function seed(page: Page, state: Record<string, unknown>) {
  await page.addInitScript(entries => {
    // só na primeira carga: recarregar a página precisa manter o que o app salvou
    for (const [key, value] of Object.entries(entries)) {
      if (sessionStorage.getItem(`seeded:${key}`)) continue
      sessionStorage.setItem(`seeded:${key}`, 'yes')
      localStorage.setItem(`soloquest:${key}`, JSON.stringify(value))
    }
  }, state)
}

/** 0.5 não é crítico nem esquiva: o inimigo sempre acerta, com o dano médio. */
export async function fixLuck(page: Page, value = 0.5) {
  await page.addInitScript(luck => { Math.random = () => luck }, value)
}

/** Avisos ficam 3s na tela, um por vez: adianta o relógio até o esperado aparecer. */
export async function expectNotice(page: Page, text: string) {
  const notice = page.getByRole('status')
  for (let shown = 0; shown < 10; shown++) {
    await notice.waitFor()
    const current = await notice.innerText()
    if (current.includes(text)) return
    await page.clock.runFor(3_100)
  }
  throw new Error(`Aviso não apareceu: ${text}`)
}

export const missions = (page: Page) => page.locator('section[data-done]')

/** Conclui a missão pelos atalhos de soma, como um jogador faria. */
export async function complete(page: Page, index: number) {
  const mission = missions(page).nth(index)
  const biggestStep = mission.getByRole('button', { name: /^Somar/ }).last()
  while ((await mission.getAttribute('data-done')) === 'false') await biggestStep.click()
}

export const saved = (page: Page, key: string) =>
  page.evaluate(name => JSON.parse(localStorage.getItem(`soloquest:${name}`) ?? 'null'), key)
