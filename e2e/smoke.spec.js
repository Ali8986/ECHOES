import { test, expect } from '@playwright/test'

test('Milestone 1 investigation smoke flow', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'ECHOES' })).toBeVisible()
  await page.getByRole('button', { name: /new investigation/i }).click()
  await expect(page.getByText('WNDR 88.4 FM')).toBeVisible()

  await page.getByRole('button', { name: /inspect transmission log/i }).click()
  await page.getByRole('button', { name: /record as evidence/i }).click()
  await expect(page.getByRole('button', { name: /evidence recorded/i })).toBeVisible()
  await page.getByRole('button', { name: /close dialog/i }).click()

  await page.getByRole('button', { name: /inspect frequency calibration chart/i }).click()
  await page.getByRole('button', { name: /record as evidence/i }).click()
  await page.getByRole('button', { name: /close dialog/i }).click()

  await page.getByRole('button', { name: /radio control console/i }).click()
  await page.getByRole('slider', { name: /frequency tuning dial/i }).fill('89')
  await page.getByRole('button', { name: /submit frequency/i }).click()
  await expect(page.getByText(/signal acquired/i)).toBeVisible()

  await page.getByRole('button', { name: /open recovered recorder/i }).click()
  await expect(page.getByRole('button', { name: /evidence recorded/i })).toBeVisible()
  await page.getByRole('button', { name: /close dialog/i }).click()

  await page.getByRole('button', { name: /journal/i }).click()
  await expect(page.getByRole('dialog', { name: /investigation journal/i })).toBeVisible()
  await expect(page.getByText('WNDR Transmission Log')).toBeVisible()
  await expect(page.getByText('Frequency Calibration Chart')).toBeVisible()
  await expect(page.getByText('Recovered Eleven-Second Signal')).toBeVisible()

  await page.reload()
  await expect(page.getByRole('button', { name: /journal/i })).toBeVisible()
  await page.getByRole('button', { name: /journal/i }).click()
  await expect(page.getByText('Recovered Eleven-Second Signal')).toBeVisible()
})

test('Responsive layouts remain usable', async ({ page }) => {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 1024, height: 768 },
    { width: 768, height: 1024 },
    { width: 375, height: 812 },
  ]) {
    await page.setViewportSize(viewport)
    await page.goto('/case/the-last-frequency')
    await expect(page.getByRole('button', { name: /journal/i })).toBeVisible()
    if (viewport.width <= 768) {
      await expect(page.getByRole('button', { name: 'Transmission Log' })).toBeVisible()
    } else {
      await expect(page.getByRole('heading', { name: 'Recover Mara’s final signal' })).toBeVisible()
    }
  }
})

test('Critical gameplay reaches a final report and saved ending', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /new investigation/i }).click()

  await page.getByRole('button', { name: /radio control console/i }).click()
  await page.getByRole('slider', { name: /frequency tuning dial/i }).fill('89')
  await page.getByRole('button', { name: /submit frequency/i }).click()
  await expect(page.getByText(/signal acquired/i)).toBeVisible()
  await page.getByRole('button', { name: /close dialog/i }).click()
  await page.getByRole('button', { name: /visit mara’s apartment/i }).click()

  await page.goto('/case/the-last-frequency/apartment')
  await page.getByRole('button', { name: /inspect handwritten letter/i }).click()
  await page.getByRole('button', { name: /record as evidence/i }).click()
  await page.getByRole('button', { name: /close dialog/i }).click()
  await page.getByRole('button', { name: /decode notebook/i }).click()
  await page.getByLabel('Decoded name').fill('NORTHPOINT')
  await page.getByRole('button', { name: /submit decode/i }).click()
  await expect(page.getByText(/northpoint.*direction/i)).toBeVisible()

  await page.goto('/case/the-last-frequency/lighthouse')
  await page.getByRole('button', { name: /inspect lighthouse maintenance records/i }).click()
  await page.getByRole('button', { name: /record as evidence/i }).click()
  await page.getByRole('button', { name: /close dialog/i }).click()
  await page.getByRole('button', { name: /inspect backup transmission equipment/i }).click()
  await page.getByRole('button', { name: /record as evidence/i }).click()
  await page.getByRole('button', { name: /close dialog/i }).click()
  await page.getByRole('button', { name: /operate lighthouse signal control/i }).click()
  await page.getByRole('button', { name: /tone 1/i }).click()
  await page.getByRole('button', { name: /tone 2/i }).click()
  await page.getByRole('button', { name: /tone 3/i }).click()
  await page.getByRole('button', { name: /transmit sequence/i }).click()
  await expect(page.getByText(/signal reconstructed/i)).toBeVisible()
  await page.getByRole('button', { name: /close dialog/i }).click()

  await page.getByRole('button', { name: /journal/i }).click()
  await page.getByRole('tab', { name: 'Deductions' }).click()
  await page.getByLabel('Conclusion').selectOption('departure')
  await page.getByLabel('Mara’s Unsent Letter').check()
  await page.getByLabel('Keeper’s Signal Record').check()
  await page.getByLabel('Recovered Eleven-Second Signal').check()
  await page.getByRole('button', { name: /evaluate deduction/i }).click()
  await expect(page.getByRole('status')).toContainText(/mara deliberately left/i)
  await page.getByLabel('Conclusion').selectOption('eliassupport')
  await page.getByLabel('Mara’s Unsent Letter').check()
  await page.getByLabel('Keeper’s Signal Record').check()
  await page.getByLabel('Recovered Eleven-Second Signal').uncheck()
  await page.getByLabel('Northpoint Maintenance Record').check()
  await page.getByRole('button', { name: /evaluate deduction/i }).click()
  await expect(page.getByRole('status')).toContainText(/concealed the timing/i)
  await page.getByRole('button', { name: /close dialog/i }).click()

  await page.goto('/case/the-last-frequency/report')
  await expect(page.getByRole('heading', { name: 'The Last Frequency' })).toBeVisible()
  await page.getByRole('button', { name: /the public record/i }).click()
  await expect(page.getByText(/publish a verified public account/i)).toBeVisible()
  await page.reload()
  await expect(page.getByText(/publish a verified public account/i)).toBeVisible()
})
