import { initializeApp } from 'firebase/app'
import {
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import {
  getFirestore,
  collection,
  doc,
  onSnapshot,
  runTransaction,
} from 'firebase/firestore'
import { firebaseConfig } from './config.js'
import { merge } from './engine.js'

export const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const database = getFirestore(app)
export const watchUser = (callback) => onAuthStateChanged(auth, callback)
export const login = () => signInWithPopup(auth, new GoogleAuthProvider())
export const logout = () => signOut(auth)

export function connect(uid, subject, state, save, status, db = database) {
  let closed = false,
    failed = false
  const ready = new Set(),
    pending = new Set()
  function report() {
    if (!closed)
      status(
        failed
          ? 'error'
          : navigator.onLine === false
            ? 'offline'
            : ready.size === 2 && !pending.size
              ? 'synced'
              : 'pending',
      )
  }
  function fail() {
    failed = true
    report()
  }
  const subscriptions = ['history', 'mistakes'].map((kind) => {
    const ref = collection(db, 'users', uid, 'subjects', subject, kind)
    return onSnapshot(
      ref,
      { includeMetadataChanges: true },
      (snapshot) => {
        if (closed) return
        if (snapshot.metadata.fromCache) {
          ready.delete(kind)
          report()
          return
        }
        const remote = new Map(snapshot.docs.map((d) => [d.id, d.data()]))
        for (const [id, value] of remote) merge(state, kind, id, value)
        ready.add(kind)
        for (const [id, value] of Object.entries(state[kind])) {
          const key = kind + '/' + id
          if (pending.has(key) || remote.get(id)?.time >= value.time) continue
          pending.add(key)
          const target = doc(ref, id)
          runTransaction(db, async (tx) => {
            const prior = await tx.get(target)
            if (!prior.exists() || prior.data().time < value.time)
              tx.set(target, value)
          })
            .then(() => {
              pending.delete(key)
              report()
            })
            .catch(fail)
        }
        save()
        report()
      },
      fail,
    )
  })
  report()
  return () => {
    closed = true
    subscriptions.forEach((stop) => stop())
  }
}
