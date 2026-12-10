'use client'

// Progreso del estudiante sobre el banco «Tareas y Study Problems resueltos»
// de Física Estadística (persistente en localStorage). Por problema: pasos de
// la resolución revelados (stepsRevealed), autopruebas respondidas
// (selfTestDone) y si se marcó como dominado (mastered). Mismo esquema que
// sm-progress (clave propia, sin interferencias).

import { useCallback, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'qm-sm-problems-v1'

export interface SmProblemProgressEntry {
  /** Total de pasos de resolución revelados (los steps de todas las parts). */
  stepsRevealed: number
  /** Autopruebas «¿Entendiste?» ya reveladas: [partId::index] */
  selfTestDone?: string[]
  mastered?: boolean
  lastStudiedAt?: number
}

type ProgressMap = Record<string, SmProblemProgressEntry>

const EMPTY_ENTRY: SmProblemProgressEntry = { stepsRevealed: 0 }

function sanitizeSelfTest(raw: unknown): string[] | undefined {
  if (!Array.isArray(raw)) return undefined
  const out = raw.filter((v): v is string => typeof v === 'string')
  return out.length > 0 ? out : undefined
}

let cache: ProgressMap | null = null
const listeners = new Set<() => void>()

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
            stepsRevealed: Number.isFinite(v.stepsRevealed) ? v.stepsRevealed : 0,
            selfTestDone: sanitizeSelfTest(v.selfTestDone),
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

export function useSmProblemsProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => EMPTY_PROGRESS)

  const setStepsRevealed = useCallback((problemId: string, n: number) => {
    const current = read()
    const prev = current[problemId] ?? EMPTY_ENTRY
    if (prev.stepsRevealed === n) return
    write({ ...current, [problemId]: { ...prev, stepsRevealed: Math.max(0, n), lastStudiedAt: Date.now() } })
  }, [])

  const revealSelfTest = useCallback((problemId: string, key: string) => {
    const current = read()
    const prev = current[problemId] ?? EMPTY_ENTRY
    const done = new Set(prev.selfTestDone ?? [])
    if (done.has(key)) return
    done.add(key)
    write({ ...current, [problemId]: { ...prev, selfTestDone: Array.from(done), lastStudiedAt: Date.now() } })
  }, [])

  const toggleMastered = useCallback((problemId: string) => {
    const current = read()
    const prev = current[problemId] ?? EMPTY_ENTRY
    write({ ...current, [problemId]: { ...prev, mastered: !prev.mastered, lastStudiedAt: Date.now() } })
  }, [])

  const clearAll = useCallback(() => {
    write({})
  }, [])

  const masteredCount = Object.values(progress).filter(e => e?.mastered).length
  const startedCount = Object.values(progress).filter(e => e && e.stepsRevealed > 0).length

  return { progress, setStepsRevealed, revealSelfTest, toggleMastered, clearAll, masteredCount, startedCount }
}
