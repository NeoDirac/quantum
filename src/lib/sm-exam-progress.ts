'use client'

// ════════════════════════════════════════════════════════════════════════════
// PROGRESO DEL SIMULADOR DE EXAMEN FINAL — Física Estadística.
// ════════════════════════════════════════════════════════════════════════════
// Persistencia en localStorage (clave 'qm-sm-exam-v1') con el mismo patrón
// hidratación-segura de mock-exam-progress: useSyncExternalStore + snapshot
// perezoso + evento 'storage' para cambios desde otra pestaña.
//
// Por simulacro se guarda:
//   · INTENTO EN CURSO (uno como máximo): respuestas por literal, momento de
//     inicio y duración elegida — sobrevive recargas y navegación (reloj de
//     pared: startedAt + duración, no un contador acumulado).
//   · INTENTOS TERMINADOS (máx. 10, el más reciente primero): fechas, duración
//     efectiva, respuestas escritas y autocalificación por problema (0–5).
//   · REVISIÓN ABIERTA: qué simulacro quedó en revisión sin cerrar (para
//     «Reanudar revisión») y, por literal, si su solución ya fue revelada y
//     si se marcó como resuelto por mi cuenta.

import { useSyncExternalStore } from 'react'

export interface SmExamAttempt {
  examId: string
  /** Momento de inicio (ms epoch) — base del reloj de pared. */
  startedAt: number
  /** Duración elegida en minutos; null = sin límite. */
  durationMin: number | null
  /** Respuestas escritas: clave de literal ('sim-1:p2:b') → texto. */
  answers: Record<string, string>
}

export interface SmExamFinishedAttempt {
  examId: string
  startedAt: number
  finishedAt: number
  /** Duración elegida (min) o null si fue sin límite. */
  durationMin: number | null
  /** Minutos efectivos entre inicio y entrega. */
  elapsedMin: number
  /** Autocalificación por problema: 'p1' → puntos (0–5, pasos de 0.5). */
  selfScores: Record<string, number>
  /** Respuestas escritas: clave de literal → texto (para la revisión). */
  answers: Record<string, string>
}

export interface SmExamReviewFlags {
  /** Claves de literal cuyo solucionario ya fue revelado. */
  revealed: Record<string, boolean>
  /** Claves de literal marcadas como «resuelto por mi cuenta». */
  solved: Record<string, boolean>
}

export interface SmExamProgressState {
  /** Intento en curso (solo uno a la vez). */
  ongoing: SmExamAttempt | null
  /** Intentos terminados, el más reciente primero (máximo 10). */
  finished: SmExamFinishedAttempt[]
  /** Simulacro con la revisión abierta («Reanudar revisión»). */
  openReviewExamId: string | null
  review: SmExamReviewFlags
}

const STORAGE_KEY = 'qm-sm-exam-v1'
const MAX_FINISHED = 10

const EMPTY: SmExamProgressState = {
  ongoing: null,
  finished: [],
  openReviewExamId: null,
  review: { revealed: {}, solved: {} },
}

// ── Carga validada (nunca confiar en lo que haya en localStorage) ────────────

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null
}

function loadAnswers(v: unknown): Record<string, string> {
  const out: Record<string, string> = {}
  if (!isRecord(v)) return out
  for (const [k, val] of Object.entries(v)) {
    if (typeof val === 'string' && val.trim() !== '') out[k] = val
  }
  return out
}

function loadScores(v: unknown): Record<string, number> {
  const out: Record<string, number> = {}
  if (!isRecord(v)) return out
  for (const [k, val] of Object.entries(v)) {
    if (typeof val === 'number' && val >= 0 && val <= 5) out[k] = val
  }
  return out
}

function loadFlags(v: unknown): Record<string, boolean> {
  const out: Record<string, boolean> = {}
  if (!isRecord(v)) return out
  for (const [k, val] of Object.entries(v)) {
    if (val === true) out[k] = true
  }
  return out
}

function load(): SmExamProgressState {
  if (typeof window === 'undefined') return EMPTY
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw)
    if (!isRecord(parsed)) return EMPTY

    const state: SmExamProgressState = {
      ongoing: null,
      finished: [],
      openReviewExamId: null,
      review: { revealed: {}, solved: {} },
    }

    if (isRecord(parsed.ongoing) &&
        typeof parsed.ongoing.examId === 'string' &&
        typeof parsed.ongoing.startedAt === 'number' &&
        (parsed.ongoing.durationMin === null || typeof parsed.ongoing.durationMin === 'number')) {
      state.ongoing = {
        examId: parsed.ongoing.examId,
        startedAt: parsed.ongoing.startedAt,
        durationMin: parsed.ongoing.durationMin,
        answers: loadAnswers(parsed.ongoing.answers),
      }
    }

    if (Array.isArray(parsed.finished)) {
      for (const f of parsed.finished) {
        if (!isRecord(f) ||
            typeof f.examId !== 'string' ||
            typeof f.startedAt !== 'number' ||
            typeof f.finishedAt !== 'number') continue
        state.finished.push({
          examId: f.examId,
          startedAt: f.startedAt,
          finishedAt: f.finishedAt,
          durationMin: f.durationMin === null ? null : (typeof f.durationMin === 'number' ? f.durationMin : null),
          elapsedMin: typeof f.elapsedMin === 'number' && f.elapsedMin >= 0 ? f.elapsedMin : 0,
          selfScores: loadScores(f.selfScores),
          answers: loadAnswers(f.answers),
        })
      }
    }

    if (typeof parsed.openReviewExamId === 'string') {
      state.openReviewExamId = parsed.openReviewExamId
    }

    if (isRecord(parsed.review)) {
      state.review = {
        revealed: loadFlags(parsed.review.revealed),
        solved: loadFlags(parsed.review.solved),
      }
    }

    return state
  } catch {
    return EMPTY
  }
}

function save(state: SmExamProgressState) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

// ── Snapshot cache (useSyncExternalStore exige referencias estables) ────────

let snapshot: SmExamProgressState = EMPTY
let snapshotRead = false

function getSnapshot(): SmExamProgressState {
  if (!snapshotRead) {
    snapshot = load()
    snapshotRead = true
  }
  return snapshot
}

function getServerSnapshot(): SmExamProgressState {
  return EMPTY
}

const listeners = new Set<() => void>()

function emit() {
  listeners.forEach(l => l())
}

function commit(next: SmExamProgressState) {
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

export function useSmExamProgress(): SmExamProgressState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

// ── Acciones ─────────────────────────────────────────────────────────────────

/** Arranca un intento (descarta cualquiera anterior sin terminar). */
export function startSmExamAttempt(examId: string, durationMin: number | null) {
  commit({
    ...getSnapshot(),
    ongoing: {
      examId,
      startedAt: Date.now(),
      durationMin,
      answers: {},
    },
  })
}

/** Guarda (con debounce desde la vista) el texto de un literal. */
export function setSmExamAnswer(key: string, text: string) {
  setSmExamAnswers({ [key]: text })
}

/** Guardado masivo (el debounce de la vista): fusiona respuestas; texto
 * vacío = literal sin responder (se borra del registro). */
export function setSmExamAnswers(patch: Record<string, string>) {
  const s = getSnapshot()
  if (!s.ongoing) return
  const answers = { ...s.ongoing.answers }
  for (const [k, v] of Object.entries(patch)) {
    if (v.trim() === '') delete answers[k]
    else answers[k] = v
  }
  commit({ ...s, ongoing: { ...s.ongoing, answers } })
}

/**
 * Entrega el intento en curso: lo convierte en intento terminado, abre su
 * revisión y lo registra en el historial (máx. 10). Devuelve el intento
 * terminado o null si no había intento en curso.
 */
export function submitSmExamAttempt(answers?: Record<string, string>): SmExamFinishedAttempt | null {
  const s = getSnapshot()
  if (!s.ongoing) return null
  const a = s.ongoing
  const now = Date.now()
  const finished: SmExamFinishedAttempt = {
    examId: a.examId,
    startedAt: a.startedAt,
    finishedAt: now,
    durationMin: a.durationMin,
    elapsedMin: Math.max(0, Math.round(((now - a.startedAt) / 60000) * 10) / 10),
    selfScores: {},
    answers: answers ?? a.answers,
  }
  commit({
    ongoing: null,
    finished: [finished, ...s.finished].slice(0, MAX_FINISHED),
    openReviewExamId: a.examId,
    review: s.review,
  })
  return finished
}

/** Descarta el intento en curso (no queda en el historial). */
export function abandonSmExamAttempt() {
  const s = getSnapshot()
  if (!s.ongoing) return
  commit({ ...s, ongoing: null })
}

/** Cierra la revisión abierta (botón «Volver al selector»). */
export function closeSmExamReview() {
  const s = getSnapshot()
  if (!s.openReviewExamId) return
  commit({ ...s, openReviewExamId: null })
}

/** Autocalificación de un problema (null = sin calificar) del último intento
 * terminado de un simulacro. */
export function setSmSelfScore(examId: string, problemId: string, score: number | null) {
  const s = getSnapshot()
  const idx = s.finished.findIndex(f => f.examId === examId)
  if (idx === -1) return
  const finished = [...s.finished]
  const f = { ...finished[idx], selfScores: { ...finished[idx].selfScores } }
  if (score === null) delete f.selfScores[problemId]
  else f.selfScores[problemId] = score
  finished[idx] = f
  commit({ ...s, finished })
}

/** Revela (u oculta) el solucionario de un literal. */
export function setSmLiteralRevealed(key: string, revealed: boolean) {
  const s = getSnapshot()
  const revealedMap = { ...s.review.revealed }
  if (revealed) revealedMap[key] = true
  else delete revealedMap[key]
  commit({ ...s, review: { ...s.review, revealed: revealedMap } })
}

/** Marca / desmarca un literal como resuelto por mi cuenta. */
export function toggleSmLiteralSolved(key: string) {
  const s = getSnapshot()
  const solvedMap = { ...s.review.solved }
  if (solvedMap[key]) delete solvedMap[key]
  else solvedMap[key] = true
  commit({ ...s, review: { ...s.review, solved: solvedMap } })
}

// ── Helpers de lectura ───────────────────────────────────────────────────────

/** Claves de literal con respuesta escrita no vacía. */
export function answeredLiteralKeys(attempt: Pick<SmExamFinishedAttempt, 'answers'>): string[] {
  return Object.keys(attempt.answers).filter(k => attempt.answers[k].trim() !== '')
}

/** Total de puntos autoasignados de un intento terminado. */
export function totalSelfScore(attempt: SmExamFinishedAttempt): number {
  return Object.values(attempt.selfScores).reduce((s, v) => s + v, 0)
}
