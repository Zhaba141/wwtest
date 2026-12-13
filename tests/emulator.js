import assert from 'node:assert/strict'
import { initializeApp, deleteApp } from 'firebase/app'
import {
  getAuth,
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth'
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  setDoc,
  getDoc,
  deleteDoc,
  terminate,
} from 'firebase/firestore'
import { connect } from '../src/cloud.js'
const apps = [],
  stops = []
const email = crypto.randomUUID() + '@example.org'
async function device(mail, newUser = false) {
  const app = initializeApp(
    { projectId: 'demo-wwtest', apiKey: 'demo-key' },
    crypto.randomUUID(),
  )
  apps.push(app)
  const auth = getAuth(app)
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  const db = getFirestore(app)
  connectFirestoreEmulator(db, '127.0.0.1', 8094)
  if (mail)
    await (
      newUser ? createUserWithEmailAndPassword : signInWithEmailAndPassword
    )(auth, mail, 'demo-wwtest')
  return { db, uid: auth.currentUser?.uid }
}
async function waitFor(check) {
  for (let i = 0; i < 150; i++) {
    if (check()) return
    await new Promise((r) => setTimeout(r, 100))
  }
  throw Error('Нет синхронизации')
}
function listen(device, state) {
  let status
  const stop = connect(
    device.uid,
    'ml',
    state,
    () => {},
    (v) => {
      status = v
    },
    device.db,
  )
  stops.push(stop)
  return { stop, ready: () => status === 'synced' }
}
try {
  const a = await device(email, true),
    b = await device(email),
    other = await device('other-' + email, true),
    guest = await device()
  const history = { one: { id: 'one', time: 1, errors: [42] } }
  const left = { history, mistakes: { 42: { time: 1, active: true } } }
  const right = { history: {}, mistakes: {} }
  const x = listen(a, left)
  await waitFor(x.ready)
  const y = listen(b, right)
  await waitFor(
    () => y.ready() && right.mistakes[42]?.active && right.history.one,
  )
  y.stop()
  right.mistakes[42] = { time: 3, active: false }
  const z = listen(b, right)
  await waitFor(() => z.ready() && !left.mistakes[42].active)
  x.stop()
  left.mistakes[42] = { time: 2, active: true }
  const newer = listen(a, left)
  await waitFor(() => newer.ready() && !left.mistakes[42].active)
  assert.deepEqual(right.history, history)
  for (const kind of ['mistakes/42', 'history/one']) {
    const path = 'users/' + a.uid + '/subjects/ml/' + kind
    const own = await getDoc(doc(a.db, path))
    assert.ok(own.exists())
    for (const client of [other, guest]) {
      const ref = doc(client.db, path)
      for (const action of [
        () => getDoc(ref),
        () => setDoc(ref, own.data()),
        () => deleteDoc(ref),
      ])
        await assert.rejects(action, { code: 'permission-denied' })
    }
  }
  console.log(
    'OK: две сессии, история, ошибки, устаревшая запись, запрет доступа гостя и чужого UID',
  )
} finally {
  stops.forEach((stop) => stop())
  for (const app of apps) {
    await terminate(getFirestore(app))
    await deleteApp(app)
  }
}
