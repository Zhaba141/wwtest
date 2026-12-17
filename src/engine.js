import { scale } from './scale.js'

export function shuffle(values) {
  const a = [...values]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Одинаковые формулировки могут проверять разные наборы утверждений.
export const questionKey = (q) =>
  JSON.stringify([q.text, q.code, q.options.map((o) => o.text).sort()])

export function uniqueQuestions(pool) {
  const seen = new Set()
  return pool.filter((q) => {
    const key = questionKey(q)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function isAnswer(q, id) {
  return (
    !q.ungraded && (id === q.correctId || Boolean(q.alsoCorrect?.includes(id)))
  )
}

export function createAttempt(
  pool,
  count,
  review = false,
  sourceOrder = false,
) {
  if (!pool.length) throw Error('Нет доступных вопросов')
  return {
    id: crypto.randomUUID(),
    review,
    index: 0,
    items: (sourceOrder ? pool : shuffle(pool)).slice(0, count).map((q) => ({
      id: q.id,
      order: shuffle(q.options.map((o) => o.id)),
      selected: null,
      checked: false,
    })),
  }
}

export function check(item, question) {
  if (item.checked || item.id !== question.id) return false
  if (question.ungraded) {
    item.ungraded = true
    item.checked = true
    return true
  }
  if (!item.order.includes(item.selected)) return false
  item.correct = isAnswer(question, item.selected)
  item.checked = true
  return true
}

export function grade(correct, total) {
  if (!Number.isInteger(total) || total < 1 || correct < 0 || correct > total)
    throw Error('Некорректный результат')
  const percent = (correct / total) * 100
  const mark = scale.find(([, min]) => correct * 100 >= min * total)[0]
  return { correct, total, wrong: total - correct, percent, mark }
}

export function complete(attempt) {
  if (attempt.items.some((i) => !i.checked)) throw Error('Тест ещё не закончен')
  const scored = attempt.items.filter((i) => !i.ungraded)
  const ungraded = attempt.items.length - scored.length
  return {
    id: attempt.id,
    ...(ungraded ? { ungraded } : {}),
    review: attempt.review,
    ...(attempt.source ? { source: attempt.source } : {}),
    time: Date.now(),
    ...grade(scored.filter((i) => i.correct).length, scored.length),
    errors: scored.filter((i) => !i.correct).map((i) => i.id),
  }
}

export function updateMistakes(state, item, review) {
  if (!item.checked || item.ungraded || (item.correct && !review)) return
  const time = Math.max(Date.now(), (state.mistakes[item.id]?.time || 0) + 1)
  state.mistakes[item.id] = { time, active: !item.correct }
}

// Снятые ошибки сохраняют метку времени, чтобы не вернуться со второго устройства.
export function merge(state, kind, id, value) {
  const previous = state[kind][id]
  if (!previous || previous.time < value.time) state[kind][id] = value
}
