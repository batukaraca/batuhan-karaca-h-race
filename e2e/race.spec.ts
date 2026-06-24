// e2e/race.spec.ts

import { test, expect } from '@playwright/test'

test.describe('Horse Racing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('shows the title and the horse list on load', async ({ page }) => {
    // Başlık kontrol
    await expect(page.locator('h1')).toHaveText('Horse Racing')

    // At listesinde 20 tane olmalı
    const horseRows = page.locator('.horse-list__table tbody tr')
    await expect(horseRows).toHaveCount(20)
  })

  test('generates a program with 6 rounds', async ({ page }) => {
    await page.getByRole('button', { name: 'Generate Program' }).click()

    // Program panelinde 6 tur başlığı olmalı
    const roundTitles = page.locator('.program-panel__container-round__title')
    await expect(roundTitles).toHaveCount(6)
  })

  test('start button is disabled before a program is generated', async ({ page }) => {
    // Program oluşturulmadan Start butonu disabled olmalı
    const startButton = page.getByRole('button', { name: 'Start' })
    await expect(startButton).toBeDisabled()
  })

  test('runs the race and shows results', async ({ page }) => {
    await page.getByRole('button', { name: 'Generate Program' }).click()
    await page.getByRole('button', { name: 'Start' }).click()

    // İlk turun sonucu gelene kadar bekle ve sonuç listesi gözükmeli.
    const resultRows = page.locator('.results-panel__container tbody tr')
    await expect(resultRows.first()).toBeVisible({ timeout: 30000 })
  })
})