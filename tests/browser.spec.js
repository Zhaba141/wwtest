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
      i === 0 ? q.options[1] : q.options.find((o) => o.id === q.correctId)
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
    await expect(page.locator('.options .right')).toHaveCount(1)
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

const java = JSON.parse(readFileSync('public/data/java/questions.json', 'utf8'))
const javaTitle = 'Программирование на языке Java'
test('Java на телефоне — заглушка, сохранение теста и поиск по конспекту', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.emulateMedia({ colorScheme: 'dark' })
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto('./')
  await button('150').click()
  await button('Предмет').click()
  await button(javaTitle).click()
  await expect(page.locator('.hero h2')).toHaveText(javaTitle)
  await expect(page.locator('.sizes button')).toHaveText(['25', '50', '60'])
  await button('60').click()
  await button('Начать тест').click()
  const attempt = await page.evaluate(
    () => JSON.parse(localStorage.getItem('wwtest:v1:guest:java')).attempt,
  )
  expect(new Set(attempt.items.map((i) => i.id)).size).toBe(60)
  await button('Официальные вопросы').click()
  await page.reload()
  await expect(page.locator('.empty h2')).toHaveText(
    'Официальных вопросов пока нет',
  )
  await expect(
    page.locator('.entry, .official-start, .options, .browse, .variants'),
  ).toHaveCount(0)
  await expect(page.locator('img.puzzled')).toBeVisible()
  expect(
    await page.locator('img.puzzled').evaluate((img) => img.naturalWidth),
  ).toBeGreaterThan(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  )
  await page.locator('.course').click()
  await page.locator('.subject').first().click()
  await expect(page.locator('.entry')).toHaveCount(25)
  await page.locator('.course').click()
  await button(javaTitle).click()
  await button('К тестам').click()
  await button('Продолжить тест').click()
  await expect(page.locator('.between strong')).toHaveText('Вопрос 1 из 60')
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('wwtest:v1:guest:java')),
  )
  expect(state.attempt).toEqual(attempt)
  await button('Конспект').click()
  await expect(page.locator('.reader article')).toHaveCount(15)
  await page.getByRole('searchbox').fill('Виженера')
  await expect(page.locator('.reader article')).toHaveCount(1)
  await page.locator('.course').click()
  await page.locator('.subject').first().click()
  await expect(page.locator('.reader')).not.toContainText('Виженера')
  await button('Тесты').click()
  await expect(button('150')).toHaveAttribute('aria-pressed', 'true')
})

test('Java — прямая ссылка, пояснения из файла, повторение и история по предметам', async ({
  page,
}) => {
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto('./?subject=java#official')
  await expect(page.locator('.course')).toContainText(javaTitle)
  await expect(page.locator('.empty h2')).toHaveText(
    'Официальных вопросов пока нет',
  )
  await button('К тестам').click()
  await button('60').click()
  await button('Начать тест').click()
  await expect(page.locator('.between strong')).toHaveText('Вопрос 1 из 60')
  const ids = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('wwtest:v1:guest:java')).attempt.items.map(
      (i) => i.id,
    ),
  )
  for (const [index, id] of ids.entries()) {
    const q = java[id - 1]
    await expect(page.locator('.panel h2')).toHaveText(q.text)
    if (q.code)
      expect(await page.locator('.snippet code').textContent()).toBe(q.code)
    const selected = q.options.find(
      (o) => (o.id === q.correctId) !== (q.id === 1),
    )
    await page
      .locator('.options')
      .getByText(selected.text, { exact: true })
      .click()
    await button('Проверить').click()
    if (q.id === 1) {
      await page.reload()
      await expect(page.locator('.options .wrong')).toBeDisabled()
      await expect(page.locator('.snippet')).toHaveText(q.code)
    }
    await expect(page.locator('.options .right span')).toHaveText(
      q.options.find((o) => o.id === q.correctId).text,
    )
    await expect(page.locator('.explain')).toContainText(q.explanation)
    await expect(page.locator('.explain small')).toHaveCount(0)
    await button(
      index === 59 ? 'Показать результат' : 'Следующий вопрос',
    ).click()
  }
  await expect(page.locator('.summary')).toContainText('98,33%')
  await page.locator('nav button').nth(1).click()
  await expect(page.locator('.panel h2')).toHaveText('На повторении — 1 вопрос')
  await button('Повторить · 1 вопрос').click()
  await expect(page.locator('.snippet')).toHaveText(java[0].code)
  await page.locator('.options').getByText('3 3', { exact: true }).click()
  await button('Проверить').click()
  await button('Показать результат').click()
  await button('Ошибки').click()
  await expect(page.locator('.empty')).toBeVisible()
  await button('История').click()
  await expect(page.locator('.record')).toHaveCount(2)
  await expect(page.locator('.record').last()).toContainText(
    '98,33% · оценка 5',
  )
  await page.locator('.record details summary').first().click()
  await page.locator('.record details details summary').click()
  await expect(page.locator('.record code')).toHaveText(java[0].code)
  await page.locator('.course').click()
  await page.locator('.subject').first().click()
  await expect(page.locator('.empty')).toContainText(
    'Пока нет завершённых тестов',
  )
})

test('Старые попытки Java доступны в тестах и не открываются во вкладке официальных вопросов', async ({
  page,
}) => {
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto('./?subject=java#official')
  await expect(page.locator('.empty')).toBeVisible()
  const item = (q) => ({
    id: q.id,
    order: q.options.map((o) => o.id),
    selected: q.correctId,
    checked: false,
  })
  const officialAttempt = {
    id: 'previous',
    variant: 'all',
    source: 'Официальные вопросы · Весь сборник',
    index: 1,
    items: [{ ...item(java[0]), checked: true, correct: true }, item(java[1])],
  }
  const attempt = { id: 'normal', index: 0, items: [item(java[2])] }
  for (const both of [false, true]) {
    await page.evaluate(
      (profile) =>
        localStorage.setItem('wwtest:v1:guest:java', JSON.stringify(profile)),
      {
        attempt: both ? attempt : null,
        officialAttempt,
        history: {},
        mistakes: {},
      },
    )
    await page.reload()
    await expect(page.locator('.empty h2')).toHaveText(
      'Официальных вопросов пока нет',
    )
    await expect(page.locator('.options,.official-start')).toHaveCount(0)
    await button('К тестам').click()
    await button(both ? 'Продолжить другую попытку' : 'Продолжить тест').click()
    await expect(page.locator('.between strong')).toHaveText('Вопрос 2 из 2')
    await expect(page.locator('.selected span')).toHaveText("char grade = 'A';")
    await button('Проверить').click()
    await button('Показать результат').click()
    await button('История').click()
    await expect(page.locator('.record')).toContainText(
      'Сборник · Весь сборник',
    )
    if (both) {
      await button('Тесты').click()
      await button('Продолжить тест').click()
      await expect(page.locator('.panel h2')).toHaveText(java[2].text)
    }
    await button('Официальные вопросы').click()
  }
})

const discrete = JSON.parse(
  readFileSync('public/data/discrete/official.json', 'utf8'),
)
test('Дискретная математика — выбор на телефоне, все варианты и общий тест', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 })
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto('./')
  await button('Предмет').click()
  await button('Дискретная математика').click()
  await expect(page).toHaveURL(/\?subject=discrete#official$/)
  await expect(page.locator('nav button')).toHaveText([
    'Официальные вопросы',
    'Ошибки',
    'История',
  ])
  await expect(page.locator('.key-notice')).toContainText('нет ключа')
  for (const v of [1, 2, 3, 4]) {
    await button('Вариант ' + v).click()
    const pool = discrete.filter((q) => q.variant === v)
    await expect(page.locator('.entry')).toHaveCount(25)
    await expect(page.locator('.entry > summary')).toHaveText(
      pool.map((q) => '№ ' + q.number + '. ' + q.text),
    )
    await expect(page.locator('.entry li')).toHaveText(
      pool.flatMap((q) => q.options.map((o) => o.text)),
    )
  }
  await button('Вперемешку').click()
  await expect(page.locator('.entry')).toHaveCount(74)
  await page.getByRole('searchbox').fill('КОМБИНАТОРИКА')
  await expect(page.locator('.entry')).toHaveCount(1)
  await page.locator('.entry > summary').click()
  await page.locator('.solution summary').click()
  await expect(page.locator('.solution')).toContainText('389 188 800')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  )
  await button('74').click()
  await button('Начать тест').click()
  await expect(page.locator('.between strong')).toHaveText('Вопрос 1 из 74')
  await button('Приостановить').click()
  await page.locator('.course').click()
  await button(javaTitle).click()
  await expect(page.locator('.empty h2')).toHaveText(
    'Официальных вопросов пока нет',
  )
})
test('Дискретная математика — оценка, восстановление, ошибки и история', async ({
  page,
}) => {
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto('./?subject=discrete')
  await button('Начать тест').click()
  for (const q of discrete.slice(0, 25)) {
    await expect(page.locator('.panel h2')).toHaveText(q.text)
    if (q.number === 2) {
      expect(
        (await page.locator('.options button span').allTextContents()).sort(),
      ).toEqual(['120', '24', '360', '504', '720'])
    }
    await expect(button('Проверить')).toBeDisabled()
    const option = q.options.find(
      (o) => (o.id === q.correctId) !== (q.number === 2),
    )
    await page
      .locator('.options')
      .getByText(option.text, { exact: true })
      .click()
    await button('Проверить').click()
    if (q.number === 2) await page.reload()
    await expect(page.locator('.options .right')).toHaveCount(1)
    await expect(page.locator('.options .right span')).toHaveText(
      q.options.find((o) => o.id === q.correctId).text,
    )
    await expect(page.locator('.explain')).toContainText(q.explanation)
    await button(
      q.number === 25 ? 'Показать результат' : 'Следующий вопрос',
    ).click()
  }
  await expect(page.locator('.summary')).toContainText('96%')
  await expect(page.locator('.summary')).toContainText('Верно — 24 из 25')
  await page.locator('nav button').nth(1).click()
  await expect(page.locator('.panel h2')).toContainText('1 вопрос')
  await page.locator('.row .primary').click()
  await expect(page.locator('.panel h2')).toHaveText(discrete[1].text)
  await page.locator('.options').getByText('720', { exact: true }).click()
  await button('Проверить').click()
  await button('Показать результат').click()
  await button('Ошибки').click()
  await expect(page.locator('.empty')).toBeVisible()
  await button('К вариантам').click()
  await expect(page.locator('.official')).toBeVisible()
  await button('История').click()
  await expect(page.locator('.record')).toHaveCount(2)
  await expect(page.locator('.record').last()).toContainText('25 вопросов')
  await expect(page.locator('.record').last()).toContainText('96%')
})

test('Дискретная математика — восстановленный вариант не наследует выбор другого текста', async ({
  page,
}) => {
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto('./?subject=discrete#official')
  await button('Начать тест').click()
  await page.evaluate((first) => {
    const k = 'wwtest:v1:guest:discrete'
    const profile = JSON.parse(localStorage.getItem(k))
    const a = profile.officialAttempt
    Object.assign(a.items[0], { checked: true, correct: true, selected: first })
    a.index = 1
    delete a.items[1].optionRevision
    a.items[1].selected = 'official-1-2-3'
    localStorage.setItem(k, JSON.stringify(profile))
  }, discrete[0].correctId)
  await page.reload()
  await expect(button('Проверить')).toBeDisabled()
  await page.locator('.options').getByText('504', { exact: true }).click()
  await page.reload()
  await expect(page.locator('.options .selected span')).toHaveText('504')
  await button('Проверить').click()
  await expect(page.locator('.options .right span')).toHaveText('720')
  await expect(page.locator('.explain')).toContainText('1560')
})

const design = JSON.parse(
  readFileSync('public/data/is-design/official.json', 'utf8'),
)
test('Проектирование ИС — каталог, выбор варианта, поиск и перемешивание на телефоне', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 })
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto('./')
  await button('Предмет').click()
  await button('Проектирование информационных систем').click()
  await expect(page).toHaveURL(/\?subject=is-design#official$/)
  await expect(page.locator('nav button')).toHaveText([
    'Официальные вопросы',
    'Ошибки',
    'История',
  ])
  const picker = page.getByRole('combobox', { name: 'Номер варианта' })
  await expect(picker.locator('option:enabled')).toHaveCount(33)
  for (const v of [1, 21, 33]) {
    await picker.selectOption({ label: 'Вариант ' + v })
    const rows = design.filter((q) => q.variant === v)
    await expect(page.locator('.entry > summary')).toHaveText(
      rows.map((q) => '№ ' + q.number + '. ' + q.text),
    )
    await expect(page.locator('.entry li')).toHaveText(
      rows.flatMap((q) => q.options.map((o) => o.text)),
    )
  }
  await button('Вперемешку').click()
  await expect(page.locator('.entry')).toHaveCount(284)
  await page.getByRole('searchbox').fill('R-03')
  await expect(page.locator('.entry')).toHaveCount(1)
  await page.locator('.entry > summary').click()
  await page.locator('.solution summary').click()
  await expect(page.locator('.solution strong')).toHaveText('Изменение статуса')
  await picker.selectOption({ label: 'Вариант 12' })
  await expect(page.locator('.entry')).toHaveCount(25)
  await button('Вперемешку').click()
  await expect(page.locator('.sizes button')).toHaveText([
    '25',
    '50',
    '100',
    '150',
    '284',
  ])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  )
  await button('284').click()
  await button('Начать тест').click()
  await expect(page.locator('.between strong')).toHaveText('Вопрос 1 из 284')
  await page.reload()
  const ids = await page.evaluate(() =>
    JSON.parse(
      localStorage.getItem('wwtest:v1:guest:is-design'),
    ).officialAttempt.items.map((i) => i.id),
  )
  expect(new Set(ids).size).toBe(284)
})

test('Проектирование ИС — проверка R-03, продолжение, результат, ошибки и история', async ({
  page,
}) => {
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto('./?subject=is-design#official')
  await page.getByRole('combobox').selectOption({ label: 'Вариант 12' })
  await button('Начать тест').click()
  const pool = design.filter((q) => q.variant === 12)
  for (const q of pool) {
    await expect(page.locator('.panel h2')).toHaveText(q.text)
    await expect(button('Проверить')).toBeDisabled()
    const option = q.options.find(
      (o) => (o.id === q.correctId) !== (q.number === 5),
    )
    await page
      .locator('.options')
      .getByText(option.text, { exact: true })
      .click()
    await button('Проверить').click()
    if (q.number === 5) await page.reload()
    await expect(page.locator('.options .right')).toHaveCount(1)
    await expect(page.locator('.options .right span')).toHaveText(
      q.options.find((o) => o.id === q.correctId).text,
    )
    await expect(page.locator('.explain')).toContainText(q.explanation)
    await button(
      q.number === 25 ? 'Показать результат' : 'Следующий вопрос',
    ).click()
  }
  await expect(page.locator('.summary')).toContainText('96%')
  await expect(page.locator('.summary')).toContainText('Верно — 24 из 25')
  await button('Повторить ошибки').click()
  const missed = pool[4]
  await page
    .locator('.options')
    .getByText(missed.options.find((o) => o.id === missed.correctId).text, {
      exact: true,
    })
    .click()
  await button('Проверить').click()
  await button('Показать результат').click()
  await button('Ошибки').click()
  await expect(page.locator('.empty')).toBeVisible()
  await button('История').click()
  await expect(page.locator('.record')).toHaveCount(2)
  await page.locator('.course').click()
  await button('Дискретная математика').click()
  await expect(page.locator('.empty')).toContainText(
    'Пока нет завершённых тестов',
  )
})

test('Проектирование ИС — один правильный ответ, в том числе после перезагрузки', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 820 })
  const button = (name) => page.getByRole('button', { name, exact: true })
  const key = 'wwtest:v1:guest:is-design'
  const q = design.find((q) => q.variant === 1 && q.number === 15)
  const old = q.options.find(
    (o) => o.text === 'Неверная схема связи между объектами',
  )
  const current = 'Недостаточное понимание предметной области'
  await page.goto('./?subject=is-design#official')
  await page.locator('.entry > summary').nth(14).click()
  await page.locator('.solution summary').nth(14).click()
  await expect(page.locator('.solution strong').nth(14)).toHaveText(current)
  await button('Начать тест').click()
  await page.evaluate((key) => {
    const state = JSON.parse(localStorage.getItem(key))
    state.officialAttempt.index = 14
    localStorage.setItem(key, JSON.stringify(state))
  }, key)
  await page.reload()
  await expect(page.locator('.clarification')).toContainText(
    'анализе деятельности',
  )
  await page.locator('.options').getByText(current, { exact: true }).click()
  await page.locator('.options').getByText(old.text, { exact: true }).click()
  await expect(page.locator('.options .selected')).toHaveCount(1)
  await button('Проверить').click()
  await page.reload()
  await expect(page.locator('.options .right span')).toHaveText(current)
  await expect(page.locator('.options .wrong span')).toHaveText(old.text)
  await expect(page.locator('.explain')).toContainText('Неверно')
  await expect(page.locator('.options button:disabled')).toHaveCount(5)
  await page.evaluate((key) => {
    const state = JSON.parse(localStorage.getItem(key))
    state.officialAttempt.items[14].correct = true
    state.mistakes = {}
    localStorage.setItem(key, JSON.stringify(state))
  }, key)
  await page.reload()
  await expect(page.locator('.explain')).toContainText(
    'зачтён по прежнему ключу',
  )
  await expect(page.locator('.options .right span')).toHaveText(current)
  await expect(page.locator('.options .wrong')).toHaveCount(0)
})

test('Проектирование ИС — в старой попытке пропущенный вопрос возвращается для ответа', async ({
  page,
}) => {
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto('./?subject=is-design#official')
  await page.getByRole('combobox').selectOption({ label: 'Вариант 12' })
  await button('Начать тест').click()
  const pool = design.filter((q) => q.variant === 12)
  await page.evaluate((pool) => {
    const key = 'wwtest:v1:guest:is-design'
    const profile = JSON.parse(localStorage.getItem(key))
    const a = profile.officialAttempt
    a.index = 6
    for (let i = 0; i < 6; i++) {
      Object.assign(
        a.items[i],
        { checked: true },
        i === 4
          ? { ungraded: true }
          : { selected: pool[i].correctId, correct: true },
      )
    }
    a.items[6].selected = pool[6].correctId
    localStorage.setItem(key, JSON.stringify(profile))
  }, pool)
  await page.reload()
  await expect(page.locator('.panel h2')).toHaveText(pool[4].text)
  await expect(page.locator('progress')).toHaveAttribute('value', '5')
  await page
    .locator('.options')
    .getByText('Изменение статуса', { exact: true })
    .click()
  await button('Проверить').click()
  await expect(page.locator('.explain')).toContainText('Верно!')
  await button('Следующий вопрос').click()
  await expect(page.locator('.panel h2')).toHaveText(pool[6].text)
  await expect(page.locator('.options .selected span')).toHaveText(
    pool[6].options.find((o) => o.id === pool[6].correctId).text,
  )
})
