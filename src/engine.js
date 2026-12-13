import { scale } from './scale.js'

export function shuffle(values) {
  const a = [...values]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function createAttempt(pool, count, review = false) {
  if (!pool.length) throw Error('Нет доступных вопросов')
  return {
    id: crypto.randomUUID(),
    review,
    index: 0,
    items: shuffle(pool)
      .slice(0, count)
      .map((q) => ({
        id: q.id,
        order: shuffle(q.options.map((o) => o.id)),
        selected: null,
        checked: false,
      })),
  }
}

export function check(item, question) {
  if (
    item.checked ||
    item.id !== question.id ||
    !item.order.includes(item.selected)
  )
    return false
  item.correct = item.selected === question.correctId
  item.checked = true
  return true
}

export function grade(correct, total) {
  if (!Number.isInteger(total) || total < 1 || correct < 0 || correct > total)
    throw Error('Некорректный результат')
  const percent = (correct / total) * 100
  const letter = scale.find(([, min]) => correct * 100 >= min * total)[0]
  return { correct, total, wrong: total - correct, percent, letter }
}

export function complete(attempt) {
  if (attempt.items.some((i) => !i.checked)) throw Error('Тест ещё не закончен')
  return {
    id: attempt.id,
    review: attempt.review,
    time: Date.now(),
    ...grade(
      attempt.items.filter((i) => i.correct).length,
      attempt.items.length,
    ),
    errors: attempt.items.filter((i) => !i.correct).map((i) => i.id),
  }
}

export function updateMistakes(state, item, review) {
  if (!item.checked || (item.correct && !review)) return
  const time = Math.max(Date.now(), (state.mistakes[item.id]?.time || 0) + 1)
  state.mistakes[item.id] = { time, active: !item.correct }
}

// Снятые ошибки сохраняют метку времени, чтобы не вернуться со второго устройства.
export function merge(state, kind, id, value) {
  const previous = state[kind][id]
  if (!previous || previous.time < value.time) state[kind][id] = value
}
