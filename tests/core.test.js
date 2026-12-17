import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  check,
  isAnswer,
  createAttempt,
  uniqueQuestions,
  questionKey,
  complete,
  grade,
  updateMistakes,
  merge,
} from '../src/engine.js'
const data = (path) =>
  JSON.parse(readFileSync('public/data/' + path + '.json', 'utf8'))
const bank = data('ml/questions')

test('Каталог, 15 тем, полный банк, уникальные ID, правильные варианты', () => {
  const courses = data('catalog')
  assert.equal(new Set(courses.map((c) => c.id)).size, courses.length)
  for (const c of courses) {
    const qs = data(
      c.id + '/' + (c.officialOnly ? c.officialFile : 'questions'),
    )
    assert.ok(qs.length)
    if (!c.officialOnly) {
      const notes = data(c.id + '/notes')
      assert.ok(notes.topics.length && notes.intro)
    }
    assert.equal(new Set(qs.map((q) => q.id)).size, qs.length)
    for (const q of qs) {
      assert.ok(q.text && q.explanation && q.options.length >= 2)
      assert.equal(new Set(q.options.map((o) => o.id)).size, q.options.length)
      assert.equal(
        q.options.filter((o) => o.id === q.correctId).length,
        q.ungraded ? 0 : 1,
      )
    }
  }
  assert.equal(data('ml/notes').topics.length, 15)
  assert.deepEqual(
    bank.map((q) => q.id),
    Array.from({ length: 300 }, (_, i) => i + 1),
  )
  assert.equal(new Set(bank.map((q) => q.text)).size, 300)
  assert.equal(bank.flatMap((q) => q.options).length, 1271)
})
test('Выбор без повторов и проверка после перестановки', () => {
  for (const n of [25, 50, 100, 150]) {
    for (let i = 0; i < 50; i++) {
      const a = createAttempt(bank, n)
      assert.equal(new Set(a.items.map((i) => i.id)).size, n)
      for (const item of a.items) {
        const q = bank[item.id - 1]
        assert.deepEqual(
          [...item.order].sort(),
          q.options.map((o) => o.id).sort(),
        )
        item.order.reverse()
        item.selected = q.correctId
        assert.ok(check(item, q) && item.correct)
        assert.equal(check(item, q), false)
      }
      assert.equal(complete(a).correct, n)
    }
  }
})
test('Границы без округления и незавершённая попытка', () => {
  for (const [n, mark] of [
    [0, 2],
    [49, 2],
    [50, 3],
    [69, 3],
    [70, 4],
    [89, 4],
    [90, 5],
    [100, 5],
  ])
    assert.equal(grade(n, 100).mark, mark)
  assert.equal(grade(12, 25).mark, 2)
  assert.equal(grade(13, 25).mark, 3)
  assert.equal(grade(25, 50).mark, 3)
  assert.equal(grade(1, 1).mark, 5)
  assert.equal(grade(2, 3).percent, (2 / 3) * 100)
  assert.equal(grade(134, 150).mark, 4)
  assert.throws(() => complete(createAttempt(bank, 25)))
})
test('Снятие только в повторении, сохранение истории и защита от устаревших данных', () => {
  const s = { mistakes: {}, history: {} }
  for (const [review, correct, active] of [
    [false, false, true],
    [false, true, true],
    [true, false, true],
    [true, true, false],
  ]) {
    const a = createAttempt([bank[0]], 150, review)
    assert.equal(a.items.length, 1)
    const item = a.items[0]
    item.selected = item.order.find(
      (id) => (id === bank[0].correctId) === correct,
    )
    check(item, bank[0])
    updateMistakes(s, item, review)
    s.history[a.id] = complete(a)
    assert.equal(s.mistakes[1].active, active)
  }
  merge(s, 'mistakes', 1, { time: 1, active: true })
  assert.equal(s.mistakes[1].active, false)
  assert.equal(Object.keys(s.history).length, 4)
})

test('Три исходных варианта, тренировочный ключ и отсутствие повторов', () => {
  const qs = data('ml/official')
  assert.equal(qs.length, 75)
  assert.equal(new Set([...qs, ...bank].map((q) => q.id)).size, 375)
  assert.equal(uniqueQuestions(qs).length, 72)
  for (const v of [1, 2, 3]) {
    const pool = qs.filter((q) => q.variant === v)
    assert.deepEqual(
      pool.map((q) => q.number),
      Array.from({ length: 25 }, (_, i) => i + 1),
    )
    const a = createAttempt(pool, 25, false, true)
    assert.deepEqual(
      a.items.map((i) => i.id),
      pool.map((q) => q.id),
    )
    for (const [i, q] of pool.entries()) {
      assert.ok(q.explanation && q.text)
      assert.equal(new Set(q.options.map((o) => o.text)).size, 5)
      assert.ok(a.items[i].order.includes(q.correctId))
      for (const id of a.items[i].order) {
        const item = { ...a.items[i], selected: id }
        assert.ok(check(item, q))
        assert.equal(item.correct, q.correctId === id)
      }
    }
  }
  for (const n of [25, 50, 72]) {
    const attempt = createAttempt(uniqueQuestions(qs), n)
    assert.equal(
      new Set(attempt.items.map((i) => qs.find((q) => q.id === i.id).text))
        .size,
      n,
    )
  }
})

test('Java — оба раздела, 60 уникальных заданий, ключ и фрагменты кода', () => {
  const java = data('java/questions')
  const subject = data('catalog').find((c) => c.id === 'java')
  assert.equal(subject.officialPending, true)
  assert.equal(subject.officialFile, undefined)
  assert.equal(data('java/notes').topics.length, 15)
  assert.equal(java.length, 60)
  assert.equal(uniqueQuestions(java).length, 60)
  assert.equal(java.filter((q) => q.code).length, 18)
  for (const [i, q] of java.entries()) {
    assert.equal(q.id, i + 1)
    assert.equal(
      q.section,
      i < 25 ? 'Основные вопросы' : 'Дополнительные вопросы',
    )
    assert.equal(new Set(q.options.map((o) => o.text)).size, 4)
    const item = createAttempt([q], 1).items[0]
    for (const selected of item.order) {
      const answer = { ...item, selected }
      assert.ok(check(answer, q))
      assert.equal(answer.correct, selected === q.correctId)
    }
  }
  for (const count of [25, 50, 60]) {
    const a = createAttempt(java, count)
    assert.equal(new Set(a.items.map((i) => i.id)).size, count)
    for (const item of a.items) {
      const q = java[item.id - 1]
      item.selected = q.correctId
      check(item, q)
    }
    assert.equal(complete(a).mark, 5)
  }
})

test('Дискретная математика — четыре варианта, совпадения, разбор без оценки', () => {
  const qs = data('discrete/official')
  assert.equal(
    data('catalog').find((c) => c.id === 'discrete').officialOnly,
    true,
  )
  assert.equal(qs.length, 100)
  assert.equal(uniqueQuestions(qs).length, 74)
  const answers = new Map()
  for (const v of [1, 2, 3, 4]) {
    const pool = qs.filter((q) => q.variant === v)
    const a = createAttempt(pool, 25, false, true)
    assert.equal(pool.length, 25)
    const state = { mistakes: {} }
    for (const [i, q] of pool.entries()) {
      assert.equal(q.number, i + 1)
      assert.equal(q.options.length, 5)
      const item = a.items[i]
      const ids = q.ungraded ? [] : [q.correctId]
      for (const id of ids) assert.ok(item.order.includes(id))
      const key = questionKey(q)
      const accepted = q.options
        .filter((o) => ids.includes(o.id))
        .map((o) => o.text)
        .sort()
      if (answers.has(key)) assert.deepEqual(accepted, answers.get(key))
      answers.set(key, accepted)
      if (!q.ungraded) item.selected = ids.at(-1)
      assert.ok(check(item, q))
      assert.equal(check(item, q), false)
      updateMistakes(state, item, false)
    }
    const record = complete(a)
    assert.equal(record.ungraded, [2, 1, 3, 1][v - 1])
    assert.equal(record.correct, 25 - record.ungraded)
    assert.equal(record.percent, 100)
    assert.deepEqual(record.errors, [])
    assert.deepEqual(state.mistakes, {})
  }
})

test('Проектирование ИС — 33 варианта, стабильный ключ для всех перестановок', () => {
  const course = data('catalog').find((c) => c.id === 'is-design')
  assert.equal(course.officialOnly, true)
  const qs = data(course.id + '/' + course.officialFile)
  assert.equal(qs.length, 825)
  assert.equal(uniqueQuestions(qs).length, 284)
  assert.deepEqual(
    qs.filter((q) => q.ungraded).map((q) => [q.variant, q.number]),
    [
      [12, 5],
      [29, 6],
    ],
  )
  const key = new Map()
  for (let v = 1; v <= 33; v++) {
    const pool = qs.filter((q) => q.variant === v)
    assert.equal(pool.length, 25)
    assert.equal(uniqueQuestions(pool).length, 25)
    const a = createAttempt(pool, 25, false, true)
    for (const [i, q] of pool.entries()) {
      assert.equal(q.number, i + 1)
      assert.equal(q.options.length, 5)
      assert.equal(new Set(q.options.map((o) => o.text)).size, 5)
      const ids = q.ungraded ? [] : [q.correctId]
      const texts = q.options
        .filter((o) => ids.includes(o.id))
        .map((o) => o.text)
        .sort()
      assert.equal(texts.length, ids.length)
      if (key.has(questionKey(q)))
        assert.deepEqual(texts, key.get(questionKey(q)))
      key.set(questionKey(q), texts)
      const item = a.items[i]
      item.selected = ids.at(-1) ?? null
      assert.ok(check(item, q))
    }
    assert.equal(complete(a).percent, 100)
  }
})

test('У каждого оцениваемого вопроса один ответ при любом порядке вариантов', () => {
  for (const course of data('catalog')) {
    const files = new Set([
      ...(course.officialOnly ? [] : ['questions']),
      ...(course.officialFile ? [course.officialFile] : []),
    ])
    for (const file of files) {
      for (const q of data(course.id + '/' + file)) {
        assert.ok(!('alsoCorrect' in q))
        const item = createAttempt([q], 1).items[0]
        const accepted = item.order.filter((id) => isAnswer(q, id))
        assert.deepEqual(accepted, q.ungraded ? [] : [q.correctId])
        if (q.ungraded) continue
        for (const selected of item.order) {
          const copy = { ...item, selected }
          assert.ok(check(copy, q))
          assert.equal(copy.correct, selected === q.correctId)
        }
      }
    }
  }
})
