'use client'

// Progreso del estudiante sobre las clases de Física Estadística
// (persistente en localStorage). Por clase: pasos de la derivación guiada
// revelados (derivationSteps), pistas reveladas (hintsUsed), pasos de
// aplicación revelados por pista (appSteps: { [índicePista]: pasos }),
// preguntas de examen marcadas (questionsDone), ejercicios con la solución
// revelada (exercisesDone) y si se marcó como dominada (mastered).
// Mismo esquema que ch5-progress (clave propia, sin interferencias).

import { useCallback, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'qm-sm-progress-v1'

export interface SmProgressEntry {
  derivationSteps: number
  hintsUsed: number
  /** Pasos de aplicación revelados, indexados por pista: { [índicePista]: pasos } */
  appSteps?: Record<number, number>
  questionsDone?: string[]
  /** Ejercicios cuya solución ya fue revelada: [exerciseId] */
  exercisesDone?: string[]
  mastered?: boolean
  lastStudiedAt?: number
}

type ProgressMap = Record<string, SmProgressEntry>

const EMPTY_ENTRY: SmProgressEntry = { derivationSteps: 0, hintsUsed: 0 }

function sanitizeAppSteps(raw: unknown): Record<number, number> | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const out: Record<number, number> = {}
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const i = Number(k)
    const n = Number(v)
    if (Number.isInteger(i) && i >= 0 && Number.isFinite(n) && n >= 0) out[i] = n
  }
  return Object.keys(out).length > 0 ? out : undefined
}

function sanitizeQuestions(raw: unknown): string[] | undefined {
  if (!Array.isArray(raw)) return undefined
  const out = raw.filter((v): v is string => typeof v === 'string')
  return out.length > 0 ? out : undefined
}

function sanitizeExercises(raw: unknown): string[] | undefined {
  return sanitizeQuestions(raw)
}

let cache: ProgressMap | null = null
const listeners = new Set<() => void>()

// Snapshot vacío ESTABLE para SSR/hidratación (misma referencia siempre).
const EMPTY_PROGRESS: ProgressMap = {}

function read(): ProgressMap {
  if (cache) return cache
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    cache = {}
    if (raw) {
      const parsed = JSON.parse(raw) as ProgressMap
      for (const [id, v] of Object.entries(parsed ?? {})) {
        if (v && typeof v === 'object') {
          cache[id] = {
            derivationSteps: Number.isFinite(v.derivationSteps) ? v.derivationSteps : 0,
            hintsUsed: Number.isFinite(v.hintsUsed) ? v.hintsUsed : 0,
            appSteps: sanitizeAppSteps(v.appSteps),
            questionsDone: sanitizeQuestions(v.questionsDone),
            exercisesDone: sanitizeExercises(v.exercisesDone),
            mastered: !!v.mastered,
            lastStudiedAt: v.lastStudiedAt,
          }
        }
      }
    }
  } catch {
    cache = {}
  }
  return cache!
}

function write(next: ProgressMap) {
  cache = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // storage full/unavailable — keep in memory
  }
  listeners.forEach(l => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useSmProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => EMPTY_PROGRESS)

  const setDerivationSteps = useCallback((topicId: string, n: number | ((prev: number) => number)) => {
    const current = read()
    const prev = current[topicId] ?? EMPTY_ENTRY
    const target = Math.max(0, typeof n === 'function' ? n(prev.derivationSteps) : n)
    if (prev.derivationSteps === target) return
    write({ ...current, [topicId]: { ...prev, derivationSteps: target, lastStudiedAt: Date.now() } })
  }, [])

  const setHintsUsed = useCallback((topicId: string, n: number) => {
    const current = read()
    const prev = current[topicId] ?? EMPTY_ENTRY
    // Reiniciar la escalera (n = 0) también borra los pasos de aplicación.
    if (n === 0) {
      if (prev.hintsUsed === 0 && !prev.appSteps) return
      write({ ...current, [topicId]: { ...prev, hintsUsed: 0, appSteps: undefined, lastStudiedAt: Date.now() } })
      return
    }
    if (prev.hintsUsed === n) return
    write({ ...current, [topicId]: { ...prev, hintsUsed: n, lastStudiedAt: Date.now() } })
  }, [])

  const setAppSteps = useCallback((topicId: string, hintIndex: number, n: number | ((prev: number) => number)) => {
    const current = read()
    const prev = current[topicId] ?? EMPTY_ENTRY
    const target = Math.max(0, typeof n === 'function' ? n(prev.appSteps?.[hintIndex] ?? 0) : n)
    if ((prev.appSteps?.[hintIndex] ?? 0) === target) return
    const nextMap = { ...(prev.appSteps ?? {}), [hintIndex]: target }
    const allZero = Object.values(nextMap).every(v => v === 0)
    write({ ...current, [topicId]: { ...prev, appSteps: allZero ? undefined : nextMap, lastStudiedAt: Date.now() } })
  }, [])

  const toggleQuestion = useCallback((topicId: string, questionId: string) => {
    const current = read()
    const prev = current[topicId] ?? EMPTY_ENTRY
    const done = new Set(prev.questionsDone ?? [])
    if (done.has(questionId)) done.delete(questionId)
    else done.add(questionId)
    const arr = Array.from(done)
    write({ ...current, [topicId]: { ...prev, questionsDone: arr.length > 0 ? arr : undefined, lastStudiedAt: Date.now() } })
  }, [])

  /** Ejercicios con solución revelada: mismo patrón que toggleQuestion. */
  const toggleExercise = useCallback((topicId: string, exerciseId: string) => {
    const current = read()
    const prev = current[topicId] ?? EMPTY_ENTRY
    const done = new Set(prev.exercisesDone ?? [])
    if (done.has(exerciseId)) done.delete(exerciseId)
    else done.add(exerciseId)
    const arr = Array.from(done)
    write({ ...current, [topicId]: { ...prev, exercisesDone: arr.length > 0 ? arr : undefined, lastStudiedAt: Date.now() } })
  }, [])

  const toggleMastered = useCallback((topicId: string) => {
    const current = read()
    const prev = current[topicId] ?? EMPTY_ENTRY
    write({ ...current, [topicId]: { ...prev, mastered: !prev.mastered, lastStudiedAt: Date.now() } })
  }, [])

  const clearAll = useCallback(() => {
    write({})
  }, [])

  const masteredCount = Object.values(progress).filter(e => e?.mastered).length
  const startedCount = Object.values(progress).filter(e =>
    e && (e.derivationSteps > 0 || e.hintsUsed > 0 || (e.questionsDone?.length ?? 0) > 0)
  ).length

  return { progress, setDerivationSteps, setHintsUsed, setAppSteps, toggleQuestion, toggleExercise, toggleMastered, clearAll, masteredCount, startedCount }
}
