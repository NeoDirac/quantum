'use client'

// Progreso del «simulacro del examen oral»: qué pasos de cada cadena de
// derivación el estudiante ya firmó como «lo sé decir en la pizarra».
// Mismo patrón hidratación-segura que recently-viewed (useSyncExternalStore
// con snapshot perezoso tras el montaje y referencia estable en el servidor).

import { useSyncExternalStore } from 'react'

export type ExamPrepState = Record<string, boolean>

const STORAGE_KEY = 'qm-exam-prep-v1'

function load(): ExamPrepState {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    // Sanitización: solo claves string → boolean.
    if (typeof parsed !== 'object' || parsed === null) return {}
    const clean: ExamPrepState = {}
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof k === 'string' && typeof v === 'boolean') clean[k] = v
    }
    return clean
  } catch {
    return {}
  }
}

function save(state: ExamPrepState) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

let snapshot: ExamPrepState = {}
let snapshotRead = false

const EMPTY: ExamPrepState = {}

function getSnapshot(): ExamPrepState {
  if (!snapshotRead) {
    snapshot = load()
    snapshotRead = true
  }
  return snapshot
}

function getServerSnapshot(): ExamPrepState {
  return EMPTY
}

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) {
      snapshot = load()
      snapshotRead = true
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export function toggleExamPrepStep(key: string) {
  const next = { ...getSnapshot() }
  if (next[key]) delete next[key]
  else next[key] = true
  snapshot = next
  snapshotRead = true
  save(next)
  listeners.forEach(l => l())
}

export function useExamPrep(): ExamPrepState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
