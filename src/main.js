import { html, render, nothing } from 'lit-html'
import {
  createElement,
  ListChecks,
  BookOpen,
  History,
  CircleX,
  Monitor,
  CloudCheck,
  CloudOff,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  GraduationCap,
  Layers,
  BookMarked,
  Check,
  X,
  Search,
  Info,
  Pause,
  RotateCcw,
  UserRound,
  RefreshCw,
  Sun,
  Moon,
} from 'lucide'
import '@fontsource-variable/manrope'
import './styles.css'
import {
  createAttempt,
  check,
  complete,
  grade,
  updateMistakes,
  merge,
} from './engine.js'
import { scale } from './scale.js'
import { firebaseConfig } from './config.js'

const root = document.querySelector('#app'),
  dialog = document.querySelector('#popup')
const icon = (i, size = 20) =>
  createElement(i, {
    width: size,
    height: size,
    'stroke-width': 2,
    'aria-hidden': true,
  })
const labels = ['Тесты', 'Ошибки', 'Конспект', 'История']
const icons = [ListChecks, CircleX, BookOpen, History]
const format = (v) => v.toLocaleString('ru-RU', { maximumFractionDigits: 2 })
const plural = (n, one, few, many) =>
  n + ' ' + ({ one, few, many }[new Intl.PluralRules('ru').select(n)] || many)
const questions = (n) => plural(n, 'вопрос', 'вопроса', 'вопросов')
const topics = (n) => plural(n, 'тема', 'темы', 'тем')
const storagePrefix = 'wwtest:v1:'
let memory = {},
  localOK = true
function read(key, fallback) {
  try {
    return (
      JSON.parse(localStorage.getItem(storagePrefix + key)) ??
      memory[key] ??
      fallback
    )
  } catch {
    localOK = false
    return memory[key] ?? fallback
  }
}
function write(key, value) {
  memory[key] = value
  try {
    localStorage.setItem(storagePrefix + key, JSON.stringify(value))
  } catch {
    localOK = false
  }
}
async function json(file) {
  const r = await fetch(import.meta.env.BASE_URL + 'data/' + file + '.json')
  if (!r.ok) throw Error(file)
  return r.json()
}
let catalog,
  course,
  bank,
  notes,
  byId,
  state,
  user,
  cloud,
  stop,
  accountKey,
  result
let tab = 0,
  mode = 'home',
  count = 25,
  query = '',
  status = 'guest'
const history = () =>
  Object.values(state.history).sort((a, b) => b.time - a.time)
const errors = () => bank.filter((q) => state.mistakes[q.id]?.active)
const save = () => write(accountKey, state)
const sync = () => {
  stop?.()
  if (user)
    stop = cloud.connect(
      user.uid,
      course.id,
      state,
      () => {
        save()
        paint()
      },
      (s) => {
        status = s
        paint()
      },
    )
}
function loadProfile() {
  stop?.()
  accountKey = (user?.uid || 'guest') + ':' + course.id
  state = read(accountKey, { history: {}, mistakes: {} })
  status = user ? 'pending' : 'guest'
  count = read('count', 25)
  mode = state.attempt ? 'quiz' : 'home'
  tab = 0
  query = ''
  sync()
  paint()
}
function choose(item) {
  dialog.close()
  course = item
  bank = item.bank
  notes = item.notes
  byId = new Map(bank.map((q) => [q.id, q]))
  write('course', item.id)
  loadProfile()
}
async function boot() {
  const list = await json('catalog')
  const loaded = await Promise.allSettled(
    list.map(async (item) => {
      const [bank, notes] = await Promise.all([
        json(item.id + '/questions'),
        json(item.id + '/notes'),
      ])
      if (!bank.length || !notes.topics.length) throw Error('Нет данных')
      return { ...item, bank, notes }
    }),
  )
  catalog = loaded.filter((i) => i.status === 'fulfilled').map((i) => i.value)
  if (!catalog.length) throw Error('Нет предметов')
  choose(catalog.find((c) => c.id === read('course', '')) || catalog[0])
  if (firebaseConfig?.apiKey) {
    try {
      cloud = await import('./cloud.js')
      cloud.watchUser((u) => {
        if (u?.uid === user?.uid) return
        dialog.close()
        user = u
        loadProfile()
        if (user) {
          const key = 'guest:' + course.id
          const guest = read(key, { history: {}, mistakes: {} })
          if (
            guest.attempt ||
            Object.keys(guest.history).length ||
            Object.keys(guest.mistakes).length
          ) {
            popup(
              'Перенести гостевой прогресс?',
              html`<p>
                  История и ошибки по предмету «${course.title}» перейдут в
                  аккаунт. Если там уже начат тест, гостевая попытка останется
                  на устройстве.
                </p>
                <button
                  class="primary"
                  @click=${() => {
                    for (const kind of ['history', 'mistakes'])
                      for (const [id, value] of Object.entries(guest[kind]))
                        merge(state, kind, id, value)
                    if (!state.attempt && guest.attempt) {
                      state.attempt = guest.attempt
                      delete guest.attempt
                      mode = 'quiz'
                    }
                    save()
                    if (localOK)
                      write(key, {
                        history: {},
                        mistakes: {},
                        attempt: guest.attempt || null,
                      })
                    dialog.close()
                    sync()
                    paint()
                  }}
                >
                  Перенести
                </button>`,
            )
          }
        }
      })
    } catch {
      cloud = null
    }
  }
}
window.addEventListener('online', sync)
window.addEventListener('offline', () => {
  if (user) {
    status = 'offline'
    paint()
  }
})
function popup(title, body) {
  render(
    html`<button
        class="close"
        aria-label="Закрыть"
        @click=${() => dialog.close()}
      >
        ${icon(X)}
      </button>
      <h2>${title}</h2>
      ${body}`,
    dialog,
  )
  if (!dialog.open) dialog.showModal()
}
function subjects() {
  popup(
    'Выберите предмет',
    catalog.map(
      (item) =>
        html` <button
          class="subject"
          @click=${() => (item === course ? dialog.close() : choose(item))}
        >
          ${item.title} ${item === course ? icon(Check) : nothing}
        </button>`,
    ),
  )
}
async function auth() {
  if (user) {
    popup(
      user.displayName || 'Аккаунт Google',
      html`<p>${user.email}</p>
        <p>${statuses[status]}</p>
        <button class="primary" @click=${() => cloud.logout()}>
          Выйти из аккаунта
        </button>`,
    )
    return
  }
  try {
    await cloud.login()
  } catch (e) {
    if (e.code === 'auth/popup-closed-by-user') return
    const info =
      e.code === 'auth/popup-blocked'
        ? 'Разрешите всплывающие окна для входа через Google.'
        : e.code === 'auth/unauthorized-domain'
          ? 'Этот домен ещё не добавлен в Firebase Authentication.'
          : 'Проверьте подключение к сети и настройки входа Google в Firebase.'
    popup(
      'Вход недоступен',
      html`<p>${info} Можно продолжать в гостевом режиме.</p>`,
    )
  }
}
const statuses = {
  guest: 'Прогресс на устройстве',
  offline: 'Без сети · на устройстве',
  error: 'На устройстве · сбой синхронизации',
  pending: 'Синхронизация…',
  synced: 'Синхронизировано',
}
function go(i, m = 'home') {
  tab = i
  mode = m
  query = ''
  paint()
  window.scrollTo(0, 0)
}
const themeColor = document.querySelector('meta[name="theme-color"]')
function updateThemeColor() {
  themeColor.content = getComputedStyle(document.documentElement)
    .getPropertyValue('--page')
    .trim()
}
updateThemeColor()
function themeButton() {
  const dark = document.documentElement.dataset.theme === 'dark'
  const label = dark ? 'Включить светлую тему' : 'Включить тёмную тему'
  function toggle() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('wwtest:theme', next)
    } catch {
      // В приватном режиме переключатель работает до перезагрузки.
    }
    updateThemeColor()
    paint()
  }
  return html`<button
    class="theme-toggle"
    aria-label=${label}
    title=${label}
    @click=${toggle}
  >
    ${icon(dark ? Sun : Moon, 21)}
  </button>`
}
function paint() {
  const active = tab === 0 && mode === 'quiz'
  render(
    html` <header>
        <div class="wrap bar">
          <button class="brand" @click=${() => go(0)}>
            <img src="./logo.svg" alt="" />Зачёт
          </button>
          <nav aria-label="Разделы">
            ${labels.map(
              (name, i) =>
                html` <button
                  aria-current=${tab === i ? 'page' : nothing}
                  @click=${() => go(i)}
                >
                  ${icon(icons[i])}${name}${i === 1 && errors().length ? html`<b>${errors().length}</b>` : nothing}
                </button>`,
            )}
          </nav>
          <div class="account-tools">
            ${themeButton()}
            <button class="login" @click=${auth}>
              ${user ? icon(UserRound) : html`<img src="./google.svg" alt="" />`}
              ${user ? 'Аккаунт' : 'Войти'}
            </button>
          </div>
        </div>
      </header>
      <main class="wrap ${active || mode === 'result' ? 'narrow' : ''}">
        <div class="top">
          ${
            active
              ? html`<button class="subtle" @click=${() => go(0)}>
                  ${icon(Pause, 17)} Приостановить
                </button>`
              : html`<h1>
                  ${tab ? ['', 'Работа над ошибками', 'Конспект', 'История'][tab] : mode === 'result' ? 'Результаты теста' : 'Подготовка к сессии'}
                  ${!tab && mode === 'home' ? html`<svg class="rays" viewBox="0 0 38 36"><path d="M5 16 9 3m6 18L28 8m-7 22 13-3" stroke="#7654f5" stroke-width="4.5" stroke-linecap="round" /></svg>` : nothing}
                </h1>`
          }
          <button
            class="status"
            @click=${() =>
              popup(
                'Сохранение прогресса',
                html` <p>
                    ${!localOK ? 'Браузер не разрешает запись. Локальные изменения могут исчезнуть после перезагрузки.' : user ? 'Попытка хранится на этом устройстве. История и очередь ошибок синхронизируются через Cloud Firestore при доступном соединении.' : 'Тест, история и ошибки сохраняются в этом браузере. Войдите через Google для синхронизации истории и ошибок между устройствами.'}
                  </p>
                  ${
                    user
                      ? html`<button
                          class="primary"
                          @click=${() => {
                            dialog.close()
                            sync()
                          }}
                        >
                          Повторить синхронизацию
                        </button>`
                      : nothing
                  }`,
              )}
          >
            ${icon(status === 'synced' ? CloudCheck : status === 'error' || status === 'offline' ? CloudOff : status === 'pending' ? RefreshCw : Monitor, 18)}${localOK ? statuses[status] : 'Локальная запись недоступна'}
          </button>
        </div>
        ${tab ? html`<button class="course" @click=${subjects}>${icon(GraduationCap)}${course.title} ${icon(ChevronDown, 16)}</button>` : nothing}
        ${tab === 1 ? mistakesPage() : tab === 2 ? notesPage() : tab === 3 ? historyPage() : active ? quiz() : mode === 'result' ? results() : home()}
      </main>`,
    root,
  )
}
function sizes() {
  return html`<div class="sizes">
    <strong>Количество вопросов</strong>
    <div role="group" aria-label="Количество вопросов">
      ${[25, 50, 100, 150].map(
        (n) =>
          html` <button
            aria-pressed=${n === count}
            @click=${() => {
              count = n
              write('count', n)
              paint()
            }}
          >
            ${n}
          </button>`,
      )}
    </div>
  </div>`
}
function start(review = false) {
  function begin() {
    dialog.close()
    state.attempt = createAttempt(review ? errors() : bank, count, review)
    save()
    go(0, 'quiz')
  }
  if (state.attempt)
    popup(
      'Начать новый тест?',
      html`<p>
          Текущая попытка не попадёт в историю. Отмеченные ошибки сохранятся.
        </p>
        <div class="row">
          <button class="primary" @click=${begin}>Начать заново</button>
          <button
            @click=${() => {
              dialog.close()
              go(0, 'quiz')
            }}
          >
            Продолжить
          </button>
        </div>`,
    )
  else begin()
}
function home() {
  const a = state.attempt,
    n = errors().length,
    h = history()
  return html` <section class="hero">
      <img class="mascot" src="./mascot.svg" alt="" />
      <div class="details">
        <button class="picker" @click=${subjects}>
          ${icon(GraduationCap, 19)} Предмет ${icon(ChevronDown, 16)}
        </button>
        <h2>${course.title}</h2>
        <div class="meta">
          ${icon(Layers, 18)} ${questions(bank.length)}
          <span></span> ${icon(BookMarked, 17)} ${topics(notes.topics.length)}
        </div>
        ${
          a
            ? html`<p>
                  ${a.review ? 'Повторение' : 'Тест'} · Вопрос ${a.index + 1} из
                  ${a.items.length}
                </p>
                <div class="row">
                  <button class="primary" @click=${() => go(0, 'quiz')}>
                    Продолжить тест ${icon(ArrowRight)}
                  </button>
                  <button
                    @click=${() => popup('Новый тест', html`${sizesDialog()}<button class="primary" @click=${() => start()}>Начать тест</button>`)}
                  >
                    Новый тест
                  </button>
                </div>`
            : html`${sizes()}<button
                  class="primary start"
                  @click=${() => start()}
                >
                  Начать тест ${icon(ArrowRight, 23)}
                </button>`
        }
      </div>
    </section>
    <div class="shortcuts">
      ${[
        [
          'Работа над ошибками',
          n ? questions(n) + ' на повторение' : 'Пока нет ошибок',
          'target',
        ],
        ['Конспект', topics(notes.topics.length) + ' курса', 'book'],
        [
          'История',
          h.length
            ? plural(h.length, 'попытка', 'попытки', 'попыток')
            : 'Пока нет попыток',
          'clock',
        ],
      ].map(
        ([title, subtitle, img], i) =>
          html`<button class="shortcut" @click=${() => go(i + 1)}>
            <img src=${'./' + img + '.svg'} alt="" />
            <div><strong>${title}</strong><small>${subtitle}</small></div>
            ${icon(ArrowUpRight, 23)}
          </button>`,
      )}
    </div>
    <button
      class="scale-link"
      @click=${() => popup('Тренировочная шкала', grading())}
    >
      ${icon(Info, 16)} Как считается оценка?
    </button>`
}
function sizesDialog() {
  return html`<label
    >Количество вопросов
    <select
      @change=${(e) => {
        count = +e.target.value
        write('count', count)
      }}
    >
      ${[25, 50, 100, 150].map((n) => html`<option ?selected=${n === count}>${n}</option>`)}
    </select></label
  >`
}
function quiz() {
  const a = state.attempt,
    item = a.items[a.index],
    q = byId.get(item.id)
  const pos = a.index + 1,
    total = a.items.length
  function verify() {
    if (!check(item, q)) return
    updateMistakes(state, item, a.review)
    save()
    paint()
    if (!item.correct || a.review) sync()
    requestAnimationFrame(() =>
      document.querySelector('.actions')?.scrollIntoView({ block: 'nearest' }),
    )
  }
  function next() {
    if (!item.checked) return
    if (pos === total) {
      result = complete(a)
      state.history[result.id] = result
      delete state.attempt
      save()
      go(0, 'result')
      sync()
    } else {
      a.index++
      save()
      paint()
      window.scrollTo(0, 0)
    }
  }
  return html`<section class="panel">
    <div class="between">
      <strong>${a.review ? 'Повторение' : 'Вопрос'} ${pos} из ${total}</strong
      ><small>№ ${q.id} · ${q.section}</small>
    </div>
    <progress max=${total} value=${a.index + Number(item.checked)}></progress>
    <h2>${q.text}</h2>
    <div class="options">
      ${item.order.map((id, i) => {
        const selected = item.selected === id,
          right = item.checked && id === q.correctId,
          wrong = item.checked && selected && !right
        return html`<button
          class=${right ? 'right' : wrong ? 'wrong' : selected ? 'selected' : ''}
          ?disabled=${item.checked}
          aria-pressed=${selected}
          @click=${() => {
            if (!item.checked) {
              item.selected = id
              save()
              paint()
            }
          }}
        >
          <b>${'АБВГДЕЖЗИКЛМ'[i] || i + 1}</b
          ><span>${q.options.find((o) => o.id === id).text}</span>
          ${right ? icon(Check) : wrong ? icon(X) : nothing}
        </button>`
      })}
    </div>
    ${
      item.checked
        ? html`<section
            role="status"
            class="explain ${item.correct ? 'right' : 'wrong'}"
          >
            <strong>${item.correct ? 'Верно!' : 'Неверно'}</strong>
            ${item.correct ? nothing : html`<p>Правильный ответ — ${q.options.find((o) => o.id === q.correctId).text}</p>`}
            <p>${q.explanation}</p>
          </section>`
        : nothing
    }
    <div class="actions">
      ${
        item.checked
          ? html`<button class="primary" @click=${next}>
              ${pos === total ? 'Показать результат' : 'Следующий вопрос'}
              ${icon(ArrowRight)}
            </button>`
          : html`<button
              class="primary"
              ?disabled=${!item.selected}
              @click=${verify}
            >
              Проверить ${icon(Check)}
            </button>`
      }
    </div>
  </section>`
}
function grading(current) {
  return html`<p>
      Процент = число верных ответов / число вопросов × 100. Оценка определяется
      до округления. Шкала тренировочная.
    </p>
    <div class="grades">
      ${scale.map(([mark, min], i) => html`<div class=${mark === current ? 'earned' : nothing}><strong>${mark}</strong><br />${i === scale.length - 1 ? 'ниже ' + scale[i - 1][1] : 'от ' + min}%</div>`)}
    </div>`
}
function results() {
  return html`<section class="panel">
    <div class="summary">
      <div class="score"><span>Оценка</span><b>${result.mark}</b></div>
      <div>
        <h2>${format(result.percent)}%</h2>
        Верно — ${result.correct} из ${result.total} · Ошибок — ${result.wrong}
      </div>
    </div>
    <h3>Тренировочная шкала</h3>
    ${grading(result.mark)}
    <div class="row">
      <button class="primary" @click=${() => go(0)}>
        К тестам ${icon(ArrowRight)}
      </button>
      ${errors().length ? html`<button @click=${() => go(1)}>Повторить ошибки</button>` : nothing}
    </div>
  </section>`
}
function empty(title, desc, img) {
  return html`<div class="panel empty">
    <img src=${'./' + img + '.svg'} alt="" />
    <h2>${title}</h2>
    <p>${desc}</p>
    <button class="primary" @click=${() => go(0)}>
      ${icon(ArrowLeft)} К тестам
    </button>
  </div>`
}
function list(ids) {
  return ids.map((id) => {
    const q = byId.get(id)
    return q
      ? html`<details>
          <summary>№ ${id}. ${q.text}</summary>
          <p>
            <strong>${q.options.find((o) => o.id === q.correctId).text}</strong>
          </p>
          ${q.explanation}
        </details>`
      : nothing
  })
}
function mistakesPage() {
  const pool = errors()
  if (!pool.length)
    return empty(
      'Нет вопросов для повторения',
      'Здесь появятся вопросы, на которые вы ответили неверно.',
      'target',
    )
  return html`<div class="panel">
    <h2>На повторении — ${questions(pool.length)}</h2>
    <p>
      Правильный ответ в этом режиме уберёт вопрос из очереди. История
      сохранится.
    </p>
    ${sizes()}<button class="primary" @click=${() => start(true)}>
      ${icon(RotateCcw)} Повторить · ${questions(Math.min(count, pool.length))}
    </button>
    <h3>Вопросы и объяснения</h3>
    ${list(pool.map((q) => q.id))}
  </div>`
}
function historyPage() {
  const records = history()
  if (!records.length)
    return empty(
      'Пока нет завершённых тестов',
      'Пройдите тест до конца, чтобы увидеть здесь свою оценку и ошибки.',
      'clock',
    )
  return html`<div class="panel">
    ${records.map(
      (r) =>
        html`<article class="record">
          <div class="between">
            <div>
              <strong
                >${r.review ? 'Повторение' : 'Тест'} ·
                ${questions(r.total)}</strong
              >
              <small
                >${new Date(r.time).toLocaleString('ru-RU', { dateStyle: 'medium', timeStyle: 'short' })}</small
              >
            </div>
            <div>Верно — ${r.correct} · Ошибок — ${r.wrong}</div>
            <strong
              >${format(r.percent)}% · оценка
              ${grade(r.correct, r.total).mark}</strong
            >
          </div>
          ${
            r.errors.length
              ? html`<details>
                  <summary>Разобрать ошибки</summary>
                  ${list(r.errors)}
                </details>`
              : nothing
          }
        </article>`,
    )}
  </div>`
}
function notesPage() {
  const norm = (s) => s.toLowerCase().replaceAll('ё', 'е')
  const found = notes.topics
    .map((t, i) => ({ ...t, i }))
    .filter((t) =>
      norm([t.title, t.example, t.formula, t.body].join(' ')).includes(
        norm(query.trim()),
      ),
    )
  return html`<section class="panel notes">
    <p>${notes.intro}</p>
    <label class="search"
      >${icon(Search)}<input
        type="search"
        aria-label="Поиск по конспекту"
        placeholder="Поиск по конспекту"
        .value=${query}
        @input=${(e) => {
          query = e.target.value
          paint()
        }}
    /></label>
    <div class="reader">
      <aside>
        ${found.map((t) => html`<button @click=${() => document.getElementById('t' + t.i).scrollIntoView()}>${t.i + 1}. ${t.title}</button>`)}
      </aside>
      <div>
        ${!found.length ? html`<p>Темы не найдены. Попробуйте другой запрос.</p>` : nothing}
        ${found.map(
          (t) =>
            html`<article id=${'t' + t.i}>
              <h2>${t.i + 1}. ${t.title}</h2>
              <p>${t.body}</p>
              ${t.formula ? html`<div class="formula">${t.formula}</div>` : nothing}
              <p><strong>Пример. </strong>${t.example}</p>
              <button
                class="subtle"
                @click=${() => document.querySelector('.search').scrollIntoView()}
              >
                К списку тем ↑
              </button>
            </article>`,
        )}
      </div>
    </div>
  </section>`
}
boot().catch(() =>
  render(
    html`<p>Не удалось загрузить предметы. Проверьте подключение.</p>
      <button @click=${() => location.reload()}>Повторить</button>`,
    root,
  ),
)
