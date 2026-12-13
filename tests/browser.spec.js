import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
const bank = JSON.parse(readFileSync('public/data/ml/questions.json', 'utf8'))

test('Гостевой тест без Firebase, восстановление, ошибки и повторение', async ({
  page,
}) => {
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.route('**/cloud-*.js', (route) => route.abort())
  const button = (name) => page.getByRole('button', { name, exact: true })
  const answer = async (correct) => {
    const id = Number(
      (await page.locator('.between small').innerText()).match(/№ (\d+)/)[1],
    )
    const q = bank[id - 1]
    const option = q.options.find((o) => (o.id === q.correctId) === correct)
    await page.getByText(option.text, { exact: true }).first().click()
    if (!seen.size) {
      const order = await page.locator('.options span').allTextContents()
      await page.reload()
      await expect(page.locator('.selected span')).toHaveText(option.text)
      expect(await page.locator('.options span').allTextContents()).toEqual(
        order,
      )
    }
    await button('Проверить').click()
    if (!seen.size) await page.reload()
    await expect(page.locator('.explain')).toContainText(q.explanation)
    await expect(page.locator('.options .right span')).toHaveText(
      q.options.find((o) => o.id === q.correctId).text,
    )
    await expect(page.locator('.options button').first()).toBeDisabled()
    return id
  }
  const seen = new Set()
  await page.goto('./')
  await expect(page.locator('.status')).toContainText('устройстве')
  await button('Начать тест').click()
  for (let i = 0; i < 25; i++) {
    const id = await answer(i > 0)
    expect(seen.has(id)).toBe(false)
    seen.add(id)
    await button(i === 24 ? 'Показать результат' : 'Следующий вопрос').click()
  }
  await expect(page.locator('.summary')).toContainText('96%')
  await expect(page.locator('.summary b')).toHaveText('A')
  for (const correct of [false, true]) {
    await page.locator('nav button').nth(1).click()
    await button('150').click()
    await button('Повторить · 1 вопрос').click()
    expect(await answer(correct)).toBe([...seen][0])
    await button('Показать результат').click()
  }
  await page.reload()
  await button('Ошибки').click()
  await expect(page.locator('.empty')).toContainText('Нет вопросов')
  await button('История').click()
  await expect(page.locator('.record')).toHaveCount(3)
  expect(errors).toEqual([])
})
test('Узкий экран, поиск и переходы', async ({ page }) => {
  await page.goto('./')
  for (const width of [320, 390, 660, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 820 })
    await expect(page.locator('.hero')).toBeVisible()
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width)
  }
  await page.setViewportSize({ width: 375, height: 800 })
  await page.locator('nav button').nth(2).click()
  await expect(page.locator('article')).toHaveCount(15)
  await page.getByRole('searchbox').fill('DBSCAN')
  await expect(page.locator('article')).toHaveCount(1)
  await page.locator('aside button').click()
  await expect(page.locator('article h2')).toContainText('Кластеризация')
})
