import { html, render, nothing } from 'lit-html'
import { keyed } from 'lit-html/directives/keyed.js'
import {
  createElement,
  ListChecks,
  Files,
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
  uniqueQuestions,
  questionKey,
  isAnswer,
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
const OFFICIAL = 4
const labels = ['Тесты', 'Ошибки', 'Конспект', 'История', 'Официальные вопросы']
const icons = [ListChecks, CircleX, BookOpen, History, Files]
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
  const r = await fetch(import.meta.env.BASE_URL + 'data/' + file + '.json', {
    cache: 'no-cache',
  })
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
const activeMistake = (q) => state.mistakes[q.id]?.active
const normalErrors = () => bank.filter(activeMistake)
const officialErrors = () =>
  uniqueQuestions(course.official.filter(activeMistake))
const errors = () =>
  course.sharedBank ? normalErrors() : [...normalErrors(), ...officialErrors()]
const questionDetails = (q) =>
  html` ${q.clarification ? html`<p class="clarification"><strong>Уточнение для тренировки.</strong> ${q.clarification}</p>` : nothing}
  ${q.code ? html`<pre class="snippet"><code>${q.code}</code></pre>` : nothing}`
const testSizes = (
  length = course.officialOnly
    ? (course.unique ?? uniqueQuestions(course.official)).length
    : bank.length,
  mixed = false,
) => [
  ...new Set(
    (mixed ? [25, 50, 100, 150, length] : [25, 50, 100, 150]).map((n) =>
      Math.min(n, length),
    ),
  ),
]
const slot = (i) => (i === OFFICIAL ? 'officialAttempt' : 'attempt')
const questionNumber = (q) =>
  q.variant ? `Вариант ${q.variant} · № ${q.number}` : `№ ${q.id}`
const answerText = (q) => q.options.find((o) => isAnswer(q, o.id)).text
const attemptTitle = (a) => {
  const title = a.source || (a.review ? 'Повторение' : 'Тест')
  return course.officialPending
    ? title.replace('Официальные вопросы · ', 'Сборник · ')
    : title
}
const hasOfficialTab = (item) =>
  item.official.length > 0 || item.officialPending
let variant = 1,
  mixedCount = 25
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
// Старые попытки из тренировочного сборника остаются доступны в «Тестах».
function readProfile(key) {
  const profile = read(key, { history: {}, mistakes: {} })
  // В старых незавершённых тестах просмотр разбора заменял ответ.
  const attempt = profile.officialAttempt
  if (attempt?.items.some((item) => item.ungraded)) {
    for (const item of attempt.items) {
      if (!item.ungraded) continue
      delete item.ungraded
      item.checked = false
    }
    attempt.index = attempt.items.findIndex((item) => !item.checked)
    write(key, profile)
  }
  // Не переносим старый выбор на другой текст под тем же ID.
  for (const item of attempt?.items ?? []) {
    const revision = byId.get(item.id)?.optionRevision
    if (!revision || revision === item.optionRevision) continue
    if (item.checked) item.previousOptions = true
    item.selected = null
    item.optionRevision = revision
  }
  if (course.officialPending && profile.officialAttempt) {
    const target = profile.attempt ? 'savedAttempt' : 'attempt'
    profile[target] = profile.officialAttempt
    profile[target].source = attemptTitle(profile[target])
    delete profile.officialAttempt
    write(key, profile)
  }
  return profile
}
function loadProfile() {
  stop?.()
  accountKey = (user?.uid || 'guest') + ':' + course.id
  state = readProfile(accountKey)
  status = user ? 'pending' : 'guest'
  const sizes = testSizes()
  count = read('count:' + course.id, read('count', 25))
  if (!sizes.includes(count)) count = sizes[0]
  mixedCount = Math.min(25, course.official.length)
  tab = hasOfficialTab(course) && location.hash === '#official' ? OFFICIAL : 0
  mode = state[slot(tab)] ? 'quiz' : 'home'
  variant = state.officialAttempt?.variant ?? (course.sharedBank ? 'all' : 1)
  query = ''
  sync()
  paint()
}
function choose(item) {
  dialog.close()
  const previousTab = course && tab
  course = item
  const url = new URL(location.href)
  if (item === catalog[0]) url.searchParams.delete('subject')
  else url.searchParams.set('subject', item.id)
  if (item.officialOnly) url.hash = '#official'
  if (!hasOfficialTab(item) && url.hash === '#official') url.hash = ''
  window.history.replaceState(null, '', url)
  bank = item.bank
  notes = item.notes
  byId = new Map([...bank, ...course.official].map((q) => [q.id, q]))
  write('course', item.id)
  loadProfile()
  if (previousTab && previousTab < OFFICIAL) go(previousTab)
}
async function boot() {
  const list = await json('catalog')
  const loaded = await Promise.allSettled(
    list.map(async (item) => {
      if (item.officialOnly) {
        const official = await json(item.id + '/' + item.officialFile)
        if (!official.length) throw Error('Нет официальных вопросов')
        return {
          ...item,
          bank: [],
          official,
          unique: uniqueQuestions(official),
        }
      }
      const sharedBank = item.officialFile === 'questions'
      const [bank, notes, separate] = await Promise.all([
        json(item.id + '/questions'),
        json(item.id + '/notes'),
        item.officialFile && !sharedBank
          ? json(item.id + '/' + item.officialFile).catch(() => [])
          : [],
      ])
      if (!bank.length || !notes.topics.length) throw Error('Нет данных')
      return {
        ...item,
        bank,
        notes,
        sharedBank,
        official: sharedBank ? bank : separate,
      }
    }),
  )
  catalog = loaded.filter((i) => i.status === 'fulfilled').map((i) => i.value)
  if (!catalog.length) throw Error('Нет предметов')
  const subject = new URLSearchParams(location.search).get('subject')
  const linked =
    catalog.find((c) => c.id === subject) ||
    (location.hash === '#official' && catalog.find((c) => c.official.length))
  choose(
    linked || catalog.find((c) => c.id === read('course', '')) || catalog[0],
  )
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
          const guest = readProfile(key)
          if (
            guest.attempt ||
            guest.savedAttempt ||
            guest.officialAttempt ||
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
                    for (const key of [
                      'attempt',
                      'officialAttempt',
                      'savedAttempt',
                    ]) {
                      if (
                        !state[key] &&
                        guest[key] &&
                        (key !== 'savedAttempt' || !guest.attempt)
                      ) {
                        state[key] = guest[key]
                        delete guest[key]
                        if (key === slot(tab)) mode = 'quiz'
                      }
                    }
                    save()
                    if (localOK)
                      write(key, {
                        history: {},
                        mistakes: {},
                        attempt: guest.attempt || null,
                        savedAttempt: guest.savedAttempt || null,
                        officialAttempt: guest.officialAttempt || null,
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
window.addEventListener('hashchange', () => {
  if (!course) return
  if (location.hash === '#official' && hasOfficialTab(course)) go(OFFICIAL)
  else if (!location.hash && tab === OFFICIAL) go(0)
})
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
  tab = course.officialOnly && (i === 0 || i === 2) ? OFFICIAL : i
  const hash = tab === OFFICIAL ? '#official' : ''
  if (location.hash !== hash)
    window.history.replaceState(
      null,
      '',
      location.pathname + location.search + hash,
    )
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
  const active = mode === 'quiz'
  const tabs = course.officialOnly
    ? [OFFICIAL, 1, 3]
    : hasOfficialTab(course)
      ? [0, 1, 2, 3, OFFICIAL]
      : [0, 1, 2, 3]
  render(
    html` <header>
        <div class="wrap bar">
          <button class="brand" @click=${() => go(0)}>
            <img src="./logo.svg" alt="" />Зачёт
          </button>
          <nav aria-label="Разделы">
            ${tabs.map(
              (i) =>
                html` <button
                  aria-current=${tab === i ? 'page' : nothing}
                  @click=${() => go(i)}
                >
                  ${icon(icons[i])}${labels[i]}${i === 1 && errors().length ? html`<b>${errors().length}</b>` : nothing}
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
              ? html`<button class="subtle" @click=${() => go(tab)}>
                  ${icon(Pause, 17)} Приостановить
                </button>`
              : html`<h1>
                  ${mode === 'result' ? 'Результаты теста' : tab === 1 ? 'Работа над ошибками' : tab ? labels[tab] : 'Подготовка к сессии'}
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
        ${tab && mode === 'home' ? html`<button class="course" @click=${subjects}>${icon(GraduationCap)}${course.title} ${icon(ChevronDown, 16)}</button>` : nothing}
        ${tab === 1 ? mistakesPage() : tab === 2 ? notesPage() : tab === 3 ? historyPage() : active ? quiz() : mode === 'result' ? results() : tab === OFFICIAL ? officialPage() : home()}
      </main>`,
    root,
  )
}
function sizes() {
  return html`<div class="sizes">
    <strong>Количество вопросов</strong>
    <div role="group" aria-label="Количество вопросов">
      ${testSizes().map(
        (n) =>
          html` <button
            aria-pressed=${n === count}
            @click=${() => {
              count = n
              write('count:' + course.id, n)
              paint()
            }}
          >
            ${n}
          </button>`,
      )}
    </div>
  </div>`
}
function start(review = false, official = false) {
  const target = official ? OFFICIAL : 0
  const key = slot(target)
  function begin() {
    dialog.close()
    if (official) {
      const pool = review ? officialErrors() : officialPool()
      const size = review ? count : variant ? pool.length : mixedCount
      state[key] = {
        ...createAttempt(pool, size, review, !review && Boolean(variant)),
        source:
          'Официальные вопросы · ' +
          (review ? 'Повторение' : variantTitle(variant)),
        variant,
      }
    } else {
      state[key] = createAttempt(review ? normalErrors() : bank, count, review)
    }
    save()
    go(target, 'quiz')
  }
  if (state[key])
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
              go(target, 'quiz')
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
    ${
      state.savedAttempt
        ? html`<div class="panel between resume">
            <div>
              <strong>Ещё одна попытка</strong>
              <small
                >Вопрос ${state.savedAttempt.index + 1} из
                ${state.savedAttempt.items.length}</small
              >
            </div>
            <button
              @click=${() => {
                const current = state.attempt
                state.attempt = state.savedAttempt
                state.savedAttempt = current
                save()
                go(0, 'quiz')
              }}
            >
              Продолжить другую попытку ${icon(ArrowRight)}
            </button>
          </div>`
        : nothing
    }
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
        write('count:' + course.id, count)
      }}
    >
      ${testSizes().map((n) => html`<option ?selected=${n === count}>${n}</option>`)}
    </select></label
  >`
}
function officialPool() {
  if (!variant) return course.unique ?? uniqueQuestions(course.official)
  if (!course.sharedBank)
    return course.official.filter((q) => q.variant === variant)
  return variant === 'all' ? bank : bank.filter((q) => q.section === variant)
}

function variantTitle(v) {
  if (!v) return 'Вперемешку'
  if (!course.sharedBank) return 'Вариант ' + v
  return v === 'all' ? 'Весь сборник' : v
}

function variantLabel(v) {
  if (!course.sharedBank || !v || v === 'all') return variantTitle(v)
  const rows = bank.filter((q) => q.section === v)
  return '№ ' + rows[0].id + '–' + rows.at(-1).id
}

function officialPage() {
  if (course.officialPending) {
    return empty(
      'Официальных вопросов пока нет',
      `В разделе «Тесты» — ${questions(bank.length)} для тренировки.`,
      'puzzled',
    )
  }
  const a = state.officialAttempt
  const pool = officialPool()
  function chooseVariant(v) {
    variant = v
    query = ''
    paint()
  }
  const versions = course.sharedBank
    ? ['all', ...new Set(bank.map((q) => q.section).filter(Boolean)), 0]
    : [...new Set(course.official.map((q) => q.variant)), 0]
  const norm = (s) => s.toLowerCase().replaceAll('ё', 'е')
  const found = pool.filter((q) =>
    norm([q.text, q.code, ...q.options.map((o) => o.text)].join(' ')).includes(
      norm(query.trim()),
    ),
  )
  return html` <section class="panel official">
      <div class="between">
        <h2>${course.sharedBank ? 'Выберите вопросы' : 'Выберите вариант'}</h2>
        <small>
          ${versions.length > 5 ? plural(versions.length - 1, 'вариант', 'варианта', 'вариантов') + ' · ' : nothing}
          ${questions(course.official.length)} ·
          ${course.sharedBank ? course.source || 'Сборник' : (course.unique ?? uniqueQuestions(course.official)).length + ' без повторов'}</small
        >
      </div>
      <div
        class=${versions.length > 5 ? 'variants compact' : 'variants'}
        role="group"
        aria-label="Варианты теста"
      >
        ${
          versions.length > 5
            ? html`
                <label class="variant-picker" data-active=${Boolean(variant)}>
                  ${icon(Files, 21)}
                  <select
                    aria-label="Номер варианта"
                    @change=${(e) => chooseVariant(versions[e.target.selectedIndex - 1])}
                  >
                    <option disabled ?selected=${!variant}>По варианту</option>
                    ${versions.slice(0, -1).map((v) => html`<option ?selected=${variant === v}>${variantLabel(v)}</option>`)}
                  </select>
                  ${icon(ChevronDown, 18)}
                </label>
                <button
                  aria-pressed=${!variant}
                  @click=${() => chooseVariant(0)}
                >
                  ${icon(Layers, 21)} Вперемешку
                  ${!variant ? icon(Check, 18) : nothing}
                </button>
              `
            : versions.map(
                (v) =>
                  html` <button
                    aria-pressed=${variant === v}
                    @click=${() => chooseVariant(v)}
                  >
                    ${icon(v ? Files : Layers, 21)}
                    <span>${variantLabel(v)}</span>
                    ${variant === v ? icon(Check, 18) : nothing}
                  </button>`,
              )
        }
      </div>
      ${
        variant
          ? nothing
          : html`<div class="sizes">
              <strong>Количество вопросов</strong>
              <div>
                ${testSizes(pool.length, true).map(
                  (n) =>
                    html` <button
                      aria-pressed=${mixedCount === n}
                      @click=${() => {
                        mixedCount = n
                        paint()
                      }}
                    >
                      ${n}
                    </button>`,
                )}
              </div>
            </div>`
      }
      <div class="between setup">
        <div>
          <strong
            >${variant ? questions(pool.length) + ' по порядку' : questions(mixedCount) + ' без повторов'}</strong
          >
          <small
            >${variant ? 'Нумерация как в файле. Варианты ответов перемешаны.' : 'Случайная выборка из всех вопросов.'}</small
          >
        </div>
        <button
          class="primary official-start"
          @click=${() => start(false, true)}
        >
          ${a ? 'Новый тест' : 'Начать тест'} ${icon(ArrowRight)}
        </button>
      </div>
      ${
        a
          ? html`<div class="between resume">
              <div>
                <strong>${a.source}</strong
                ><small>Вопрос ${a.index + 1} из ${a.items.length}</small>
              </div>
              <button @click=${() => go(OFFICIAL, 'quiz')}>
                Продолжить тест ${icon(ArrowRight)}
              </button>
            </div>`
          : nothing
      }
      ${
        officialErrors().length
          ? html`<button class="review-link" @click=${() => start(true, true)}>
              ${icon(RotateCcw, 18)} Повторить ошибки ·
              ${questions(Math.min(count, officialErrors().length))}
            </button>`
          : nothing
      }
      <div class="key-notice">
        ${icon(Info, 18)}
        <span
          >${
            course.sharedBank
              ? 'Вопросы, ответы и объяснения взяты из сборника. Очередь ошибок общая с вкладкой «Тесты».'
              : 'В исходном файле нет ключа. Ответы и объяснения тренировочные. В каждом вопросе один верный вариант.'
          }${course.answerNote || ''}</span
        >
      </div>
    </section>
    <section class="panel browse">
      <div class="between">
        <h2>
          ${!variant ? 'Все вопросы без повторов' : course.sharedBank ? variantTitle(variant) : 'Вопросы варианта ' + variant}
        </h2>
        <small>${found.length} из ${pool.length}</small>
      </div>
      <label class="search"
        >${icon(Search)}
        <input
          type="search"
          placeholder="Поиск по вопросам и ответам"
          aria-label="Поиск по вопросам и ответам"
          .value=${query}
          @input=${(e) => {
            query = e.target.value
            paint()
          }}
        />
      </label>
      ${!found.length ? html`<p>Совпадений нет. Измените запрос или выберите другой вариант.</p>` : nothing}
      ${found.map((q) =>
        keyed(
          q.id,
          html`<details class="entry">
            <summary>
              ${variant && q.variant ? '№ ' + q.number : questionNumber(q)}.
              ${q.text}
            </summary>
            ${questionDetails(q)}
            <ol>
              ${q.options.map((o) => html`<li>${o.text}</li>`)}
            </ol>
            <details class="solution">
              <summary>Ответ и объяснение</summary>
              <p><strong>${answerText(q)}</strong></p>
              ${q.explanation}
            </details>
          </details>`,
        ),
      )}
    </section>`
}

function quiz() {
  const a = state[slot(tab)],
    item = a.items[a.index],
    q = byId.get(item.id)
  const pos = a.index + 1,
    total = a.items.length
  const nextIndex = a.items.findIndex(
    (other, i) => i > a.index && !other.checked,
  )
  // Не меняем уже начисленный балл при возобновлении старой попытки.
  const previousKey =
    item.checked && item.correct && !isAnswer(q, item.selected)
  function verify() {
    if (!check(item, q)) return
    updateMistakes(state, item, a.review)
    if (q.variant && a.review && item.correct) {
      for (const copy of course.official) {
        if (questionKey(copy) === questionKey(q) && activeMistake(copy))
          updateMistakes(state, { ...item, id: copy.id }, true)
      }
    }
    save()
    paint()
    if (!item.correct || a.review) sync()
    requestAnimationFrame(() =>
      document.querySelector('.actions')?.scrollIntoView({ block: 'nearest' }),
    )
  }
  function next() {
    if (!item.checked) return
    if (nextIndex === -1) {
      result = complete(a)
      state.history[result.id] = result
      delete state[slot(tab)]
      if (tab === 0 && state.savedAttempt) {
        state.attempt = state.savedAttempt
        delete state.savedAttempt
      }
      save()
      go(tab, 'result')
      sync()
    } else {
      a.index = nextIndex
      save()
      paint()
      window.scrollTo(0, 0)
    }
  }
  return html`<section class="panel">
    <div class="between">
      <strong>${a.review ? 'Повторение' : 'Вопрос'} ${pos} из ${total}</strong
      ><small
        >${questionNumber(q)} ·
        ${tab === OFFICIAL ? 'Официальные вопросы' : q.section}</small
      >
    </div>
    <progress
      max=${total}
      value=${a.items.filter((i) => i.checked).length}
    ></progress>
    <h2>${q.text}</h2>
    ${questionDetails(q)}
    <div class="options">
      ${item.order.map((id, i) => {
        const selected = item.selected === id,
          right = item.checked && isAnswer(q, id),
          wrong = item.checked && selected && !item.correct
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
            <strong
              >${item.previousOptions ? (item.correct ? 'Балл за прежний ответ сохранён' : 'Прежний ответ был неверным') : previousKey ? 'Ответ зачтён по прежнему ключу' : item.correct ? 'Верно!' : 'Неверно'}</strong
            >
            ${item.previousOptions ? html`<p>Восстановлены варианты из файла. Ответ для тренировки — ${answerText(q)}.</p>` : previousKey ? html`<p>Теперь засчитывается только один вариант — ${answerText(q)}.</p>` : item.correct ? nothing : html`<p>Правильный ответ — ${answerText(q)}</p>`}
            <p>${q.explanation}</p>
            ${q.variant ? html`<small>Тренировочное объяснение</small>` : nothing}
          </section>`
        : nothing
    }
    <div class="actions">
      ${
        item.checked
          ? html`<button class="primary" @click=${next}>
              ${nextIndex === -1 ? 'Показать результат' : 'Следующий вопрос'}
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
      Процент = число верных ответов / общее число вопросов × 100. Оценка
      определяется до округления. Шкала тренировочная.
    </p>
    <div class="grades">
      ${scale.map(([mark, min], i) => html`<div class=${mark === current ? 'earned' : nothing}><strong>${mark}</strong><br />${i === scale.length - 1 ? 'ниже ' + scale[i - 1][1] : 'от ' + min}%</div>`)}
    </div>`
}
function results() {
  return html`<section class="panel">
    ${result.source ? html`<h3 class="source-title">${result.source}</h3>` : nothing}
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
      <button class="primary" @click=${() => go(tab)}>
        ${tab === OFFICIAL ? 'К вариантам' : 'К тестам'} ${icon(ArrowRight)}
      </button>
      ${tab === OFFICIAL ? (officialErrors().length ? html`<button @click=${() => start(true, true)}>Повторить ошибки</button>` : nothing) : errors().length ? html`<button @click=${() => go(1)}>Повторить ошибки</button>` : nothing}
    </div>
  </section>`
}
function empty(title, desc, img) {
  return html`<div class="panel empty">
    <img class=${img} src=${'./' + img + '.svg'} alt="" />
    <h2>${title}</h2>
    <p>${desc}</p>
    <button class="primary" @click=${() => go(0)}>
      ${icon(ArrowLeft)} ${course.officialOnly ? 'К вариантам' : 'К тестам'}
    </button>
  </div>`
}
function list(ids) {
  return ids.map((id) => {
    const q = byId.get(id)
    return q
      ? html`<details>
          <summary>
            ${q.variant ? 'Официальные вопросы · ' : ''}${questionNumber(q)}.
            ${q.text}
          </summary>
          ${questionDetails(q)}
          <p>
            <strong>${answerText(q)}</strong>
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
    ${sizes()}
    <div class="row">
      ${
        normalErrors().length
          ? html`<button class="primary" @click=${() => start(true)}>
              ${icon(RotateCcw)}
              ${!course.sharedBank && officialErrors().length ? 'Основной тест' : 'Повторить'}
              · ${questions(Math.min(count, normalErrors().length))}
            </button>`
          : nothing
      }
      ${
        !course.sharedBank && officialErrors().length
          ? html`<button class="primary" @click=${() => start(true, true)}>
              ${icon(RotateCcw)} Официальные вопросы ·
              ${Math.min(count, officialErrors().length)}
            </button>`
          : nothing
      }
    </div>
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
              <strong>${attemptTitle(r)} · ${questions(r.total)}</strong>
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
