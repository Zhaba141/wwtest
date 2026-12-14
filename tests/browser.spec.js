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
  await expect(page.locator('.summary b')).toHaveText('5')
  for (const correct of [false, true]) {
    await page.locator('nav button').nth(1).click()
    await button('150').click()
    await button('Повторить · 1 вопрос').click()
    expect(await answer(correct)).toBe([...seen][0])
    await button('Показать результат').click()
    await expect(page.locator('.summary b')).toHaveText(correct ? '5' : '2')
    await expect(page.locator('.grades .earned strong')).toHaveText(
      correct ? '5' : '2',
    )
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

test('Выбор темы сохраняется, текущий ответ не сбрасывается', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('./')
  const root = page.locator('html')
  const light = page.getByRole('button', { name: 'Включить светлую тему' })
  const dark = page.getByRole('button', { name: 'Включить тёмную тему' })
  await expect(root).toHaveAttribute('data-theme', 'dark')
  const bg = () => root.evaluate((el) => getComputedStyle(el).backgroundColor)
  const darkBackground = await bg()
  await light.click()
  await page.reload()
  await expect(root).toHaveAttribute('data-theme', 'light')
  expect(await bg()).not.toBe(darkBackground)
  await page.locator('.start').click()
  await page.locator('.options button').first().click()
  const answer = await page.locator('.selected span').innerText()
  await dark.click()
  await page.emulateMedia({ colorScheme: 'light' })
  await page.reload()
  await expect(light).toBeVisible()
  expect(await bg()).toBe(darkBackground)
  await expect(page.locator('.selected span')).toHaveText(answer)
  await page.getByRole('button', { name: 'Проверить', exact: true }).click()
  await light.click()
  await expect(page.locator('.explain')).toBeVisible()
  await expect(page.locator('.options button').first()).toBeDisabled()
})
test('Старые попытки с буквами показывают числовые оценки', async ({
  page,
}) => {
  await page.goto('./')
  await page.evaluate(() => {
    localStorage.setItem(
      'wwtest:v1:guest:ml',
      JSON.stringify({
        mistakes: {},
        history: {
          old: {
            id: 'old',
            time: 123456789,
            correct: 25,
            total: 50,
            wrong: 25,
            percent: 50,
            letter: 'F',
            errors: [],
            review: false,
          },
        },
      }),
    )
  })
  await page.reload()
  await page.getByRole('button', { name: 'История', exact: true }).click()
  await expect(page.locator('.record')).toContainText('50% · оценка 3')
})

const official = JSON.parse(
  readFileSync('public/data/ml/official.json', 'utf8'),
)
test('Официальный вариант, сохранение двух попыток и работа над ошибками', async ({
  page,
}) => {
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto('./')
  await button('Начать тест').click()
  const original = await page.locator('.panel h2').innerText()
  await button('Официальные вопросы').click()
  await expect(page.locator('.entry')).toHaveCount(25)
  await expect(page.locator('.key-notice')).toContainText('нет ключа')
  await button('Начать тест').click()
  for (let i = 0; i < 25; i++) {
    const q = official[i]
    await expect(page.locator('.panel h2')).toHaveText(q.text)
    const selected =
      i === 0
        ? q.options[1]
        : q.options.find((o) => o.id === (q.alsoCorrect?.[0] || q.correctId))
    await page
      .locator('.options')
      .getByText(selected.text, { exact: true })
      .click()
    await button('Проверить').click()
    if (i === 0) {
      await page.reload()
      await expect(page.locator('.options .wrong span')).toHaveText(
        selected.text,
      )
      await button('Тесты').click()
      await button('Продолжить тест').click()
      await expect(page.locator('.panel h2')).toHaveText(original)
      await button('Официальные вопросы').click()
      await button('Продолжить тест').click()
    }
    await expect(page.locator('.options .right')).toHaveCount(
      q.alsoCorrect ? 2 : 1,
    )
    await expect(page.locator('.explain')).toContainText(q.explanation)
    await button(i === 24 ? 'Показать результат' : 'Следующий вопрос').click()
  }
  await expect(page.locator('.summary')).toContainText('96%')
  await button('Повторить ошибки').click()
  await expect(page.locator('.panel h2')).toHaveText(official[0].text)
  await page
    .locator('.options')
    .getByText(official[0].options[0].text, { exact: true })
    .click()
  await button('Проверить').click()
  await button('Показать результат').click()
  await button('Ошибки').click()
  await expect(page.locator('.empty')).toBeVisible()
  await button('История').click()
  await expect(page.locator('.record')).toHaveCount(2)
  await expect(page.locator('.record').last()).toContainText(
    'Официальные вопросы · Вариант 1',
  )
  await button('Тесты').click()
  await button('Продолжить тест').click()
  await expect(page.locator('.panel h2')).toHaveText(original)
})

test('Прямая ссылка, все варианты ответа, поиск и общий тест на телефоне', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('./#official')
  await expect(page.locator('.official')).toBeVisible()
  for (const v of [1, 2, 3]) {
    await page
      .getByRole('button', { name: 'Вариант ' + v, exact: true })
      .click()
    const entries = page.locator('.entry')
    await expect(entries).toHaveCount(25)
    const rows = official.filter((q) => q.variant === v)
    await expect(page.locator('.entry > summary')).toHaveText(
      rows.map((q) => '№ ' + q.number + '. ' + q.text),
    )
    await expect(page.locator('.entry li')).toHaveText(
      rows.flatMap((q) => q.options.map((o) => o.text)),
    )
  }
  await page.getByRole('button', { name: 'Вперемешку' }).click()
  await expect(page.locator('.entry')).toHaveCount(72)
  await page.getByRole('searchbox').fill('AlexNet')
  await expect(page.locator('.entry')).toHaveCount(1)
  await page.locator('.entry > summary').click()
  await page.locator('.solution summary').click()
  await expect(page.locator('.solution strong')).toHaveText('2012')
  await page.getByRole('button', { name: '72', exact: true }).click()
  await page.locator('.official-start').click()
  await expect(page.locator('.between strong')).toHaveText('Вопрос 1 из 72')
  const ids = await page.evaluate(() =>
    JSON.parse(
      localStorage.getItem('wwtest:v1:guest:ml'),
    ).officialAttempt.items.map((i) => i.id),
  )
  expect(
    new Set(ids.map((id) => official.find((q) => q.id === id).text)).size,
  ).toBe(72)
})
