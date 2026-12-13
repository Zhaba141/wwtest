import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  check,
  createAttempt,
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
    const qs = data(c.id + '/questions'),
      notes = data(c.id + '/notes')
    assert.ok(qs.length && notes.topics.length && notes.intro)
    assert.equal(new Set(qs.map((q) => q.id)).size, qs.length)
    for (const q of qs) {
      assert.ok(q.text && q.explanation && q.options.length >= 2)
      assert.equal(new Set(q.options.map((o) => o.id)).size, q.options.length)
      assert.equal(q.options.filter((o) => o.id === q.correctId).length, 1)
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
