'use client'

// Progreso del simulacro del examen ESCRITO: por cada literal se registra
//  · revealed — si el estudiante ya reveló/consultó su solución
//  · solved  — si lo resolvió por su cuenta (modo examen, autoevaluación)
// Persistencia en localStorage con el mismo patrón hidratación-segura de
// recently-viewed (useSyncExternalStore + snapshot perezoso).

import { useSyncExternalStore } from 'react'

export interface MockLiteralProgress {
  revealed?: boolean
  solved?: boolean
}

export type MockExamProgress = Record<string, MockLiteralProgress>

const STORAGE_KEY = 'qm-mock-exam-v1'

function load(): MockExamProgress {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return {}
    const clean: MockExamProgress = {}
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof k === 'string' && v && typeof v === 'object') {
        const rec = v as Record<string, unknown>
        const entry: MockLiteralProgress = {}
        if (typeof rec.revealed === 'boolean') entry.revealed = rec.revealed
        if (typeof rec.solved === 'boolean') entry.solved = rec.solved
        if (entry.revealed !== undefined || entry.solved !== undefined) clean[k] = entry
      }
    }
    return clean
  } catch {
    return {}
  }
}

function save(state: MockExamProgress) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

let snapshot: MockExamProgress = {}
let snapshotRead = false

const EMPTY: MockExamProgress = {}

function getSnapshot(): MockExamProgress {
  if (!snapshotRead) {
    snapshot = load()
    snapshotRead = true
  }
  return snapshot
}

function getServerSnapshot(): MockExamProgress {
  return EMPTY
}

const listeners = new Set<() => void>()

function emit() {
  listeners.forEach(l => l())
}

function setEntry(key: string, patch: MockLiteralProgress) {
  const next = { ...getSnapshot() }
  const cur = next[key] ?? {}
  next[key] = { ...cur, ...patch }
  // Limpia entradas vacías para no engordar el storage.
  const e = next[key]
  if (!e.revealed && !e.solved) delete next[key]
  snapshot = next
  snapshotRead = true
  save(next)
  emit()
}

export function setRevealed(key: string, revealed: boolean) {
  setEntry(key, { revealed })
}

export function setSolved(key: string, solved: boolean) {
  setEntry(key, { solved })
}

export function toggleSolved(key: string) {
  const cur = getSnapshot()[key]
  setEntry(key, { solved: !cur?.solved })
}

/** Revela todas las soluciones de un problema (o las oculta). */
export function setProblemRevealed(
  versionId: string,
  problemId: string,
  literalIds: string[],
  revealed: boolean,
) {
  literalIds.forEach(lid => setRevealed(`${versionId}:${problemId}:${lid}`, revealed))
}

/** Reinicia el progreso de una versión completa. */
export function resetVersionProgress(
  versionId: string,
  literalIds: string[],
) {
  const next = { ...getSnapshot() }
  literalIds.forEach(k => delete next[k])
  snapshot = next
  snapshotRead = true
  save(next)
  emit()
}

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

export function useMockExam(): MockExamProgress {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

// ── Preferencias de la vista (versión y modo) ────────────────────────────────
// Se guardan aparte para reanudar donde se quedó. Mismo patrón hidratación-
// segura que el progreso: useSyncExternalStore con snapshot de servidor.

const PREF_KEY = 'qm-mock-exam-prefs-v1'

export interface MockExamPrefs {
  versionId: string | null
  mode: 'exam' | 'study'
}

const DEFAULT_PREFS: MockExamPrefs = { versionId: null, mode: 'exam' }

function loadMockExamPrefsRaw(): MockExamPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS
  try {
    const raw = localStorage.getItem(PREF_KEY)
    if (!raw) return DEFAULT_PREFS
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object') {
      const versionId = typeof parsed.versionId === 'string' ? parsed.versionId : null
      const mode = parsed.mode === 'study' ? 'study' : 'exam'
      return { versionId, mode }
    }
  } catch {
    // ignore
  }
  return DEFAULT_PREFS
}

let prefsSnapshot: MockExamPrefs = DEFAULT_PREFS
let prefsRead = false

function getPrefsSnapshot(): MockExamPrefs {
  if (!prefsRead) {
    prefsSnapshot = loadMockExamPrefsRaw()
    prefsRead = true
  }
  return prefsSnapshot
}

function getPrefsServerSnapshot(): MockExamPrefs {
  return DEFAULT_PREFS
}

export function setMockExamPrefs(prefs: MockExamPrefs) {
  prefsSnapshot = prefs
  prefsRead = true
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify(prefs))
    } catch {
      // ignore
    }
  }
  emit()
}

export function useMockExamPrefs(): MockExamPrefs {
  return useSyncExternalStore(subscribe, getPrefsSnapshot, getPrefsServerSnapshot)
}
