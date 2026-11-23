'use client'

// ════════════════════════════════════════════════════════════════════════════
// «CAPÍTULO 4 — GRIFFITHS» — Mecánica cuántica en tres dimensiones (§4.1–§4.4.3)
// ════════════════════════════════════════════════════════════════════════════
// Los siete temas del capítulo 4: lista de tarjetas con figura SVG + ficha
// completa (idea física, montaje, derivación guiada paso a paso, resultados
// clave, escalera de pistas graduadas con aplicación paso a paso, preguntas de
// examen, errores comunes, prerrequisitos y puentes con el capítulo 2).
// Reutiliza el sistema visual de book-potentials-view (BookMarkdown, escalera
// de pistas, stepper) y la persistencia de ch4-progress (localStorage).
// ════════════════════════════════════════════════════════════════════════════

import { useEffect, useMemo, useState } from 'react'
import { useUI } from '@/lib/store'
import { BOOK_POTENTIALS, POTENTIAL_KIND_META } from '@/data/book-potentials'
import type { PotentialHint, PotentialHintKind } from '@/data/book-potentials'
import {
  CH4_TOPICS, CH4_SECTION_LABELS, getCh4Topic, totalCh4AppSteps,
} from '@/data/ch4-topics'
import type { Ch4Topic, Ch4Figure } from '@/data/ch4-topics'
import { useCh4Progress } from '@/lib/ch4-progress'
import { recordView } from '@/lib/recently-viewed'
import { BookMarkdown } from '@/components/book-problems-view'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { BlockMath } from 'react-katex'
import 'katex/dist/katex.min.css'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
  Orbit, ArrowLeft, ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  Star, CheckCircle2, Lock, Lightbulb, RotateCcw, PlayCircle, BadgeCheck,
  Compass, PenLine, Wrench, Eye, Footprints, Activity, XCircle,
  GraduationCap, Award, Info, Link2, BookMarked, ListChecks,
} from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// Figuras SVG de cada tema (Ch4Figure).
// Versión pequeña (tarjetas de la lista) y grande (detalle, con ejes y labels).
// ─────────────────────────────────────────────────────────────────────────────

const CH4_FIG_ARIA: Record<Ch4Figure, string> = {
  'spherical-well': 'Figura: pozo esférico infinito, V = 0 para r < a y pared infinita en r = a',
  'coulomb': 'Figura: potencial coulombiano atractivo V(r) = −e²/4πε₀r, que tiende a −∞ en el origen y a 0 desde abajo a grandes distancias',
  'ladder': 'Figura: escalera de niveles m de −l a l con los operadores L₊ que sube y L₋ que baja',
  'spinor': 'Figura: esfera de Bloch con un vector de espín inclinado respecto al eje z',
  'stern-gerlach': 'Figura: experimento de Stern-Gerlach, un haz que atraviesa un imán y se parte en dos',
  'precession': 'Figura: cono de precesión de Larmor, el espín gira alrededor del campo B',
  'addition': 'Figura: suma de dos momentos angulares J₁ y J₂ con su resultante J',
}

function Ch4FigureGraph({ type, large = false, className }: {
  type: Ch4Figure
  large?: boolean
  className?: string
}) {
  const curve = 'stroke-orange-600 dark:stroke-orange-400'
  const axis = 'stroke-muted-foreground/40'
  const textCls = 'fill-muted-foreground'

  if (!large) {
    return (
      <svg viewBox="0 0 112 56" className={cn('h-auto w-full select-none', className)} role="img" aria-label={CH4_FIG_ARIA[type]}>
        {type === 'spherical-well' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="38" x2="86" y2="38" strokeWidth="3.5" className={curve} />
            <line x1="86" y1="38" x2="86" y2="12" strokeWidth="3.5" className={curve} />
            <path d="M 81.5 18 L 86 10 L 90.5 18" strokeWidth="2.5" className={curve} />
            <line x1="22" y1="33" x2="22" y2="43" strokeWidth="2.5" className={curve} />
          </g>
        )}
        {type === 'coulomb' && (
          <g fill="none" strokeLinecap="round">
            <line x1="12" y1="12" x2="102" y2="12" strokeWidth="1.5" strokeDasharray="5 4" className={axis} />
            <path d="M 30 48 C 50 43 66 30 82 22 S 100 15 104 13.5" strokeWidth="3.5" className={curve} />
          </g>
        )}
        {type === 'ladder' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="56" y1="6" x2="56" y2="50" strokeWidth="1.5" className={axis} />
            {[12, 20, 28, 36, 44].map(y => (
              <line key={y} x1="48" y1={y} x2="64" y2={y} strokeWidth="2.5" className={curve} />
            ))}
            <path d="M 71 40 L 71 20" strokeWidth="2" className={curve} />
            <path d="M 67.5 24 L 71 17 L 74.5 24" strokeWidth="2" className={curve} />
            <path d="M 41 20 L 41 40" strokeWidth="2" className={curve} />
            <path d="M 37.5 36 L 41 43 L 44.5 36" strokeWidth="2" className={curve} />
          </g>
        )}
        {type === 'spinor' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="56" cy="30" r="17" strokeWidth="1.5" className={axis} />
            <ellipse cx="56" cy="30" rx="17" ry="6" strokeWidth="1.2" strokeDasharray="4 3" className={axis} />
            <line x1="56" y1="11" x2="56" y2="49" strokeWidth="1.2" className={axis} />
            <line x1="56" y1="30" x2="68" y2="18" strokeWidth="3" className={curve} />
            <path d="M 63 21 L 68.5 16.5 L 69 22.5" strokeWidth="2.5" className={curve} />
          </g>
        )}
        {type === 'stern-gerlach' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="10" cy="28" r="2.5" className="fill-orange-600 dark:fill-orange-400" stroke="none" />
            <line x1="13" y1="28" x2="38" y2="28" strokeWidth="2.5" className={curve} />
            <rect x="38" y="12" width="22" height="32" strokeWidth="1.8" className={axis} />
            <line x1="60" y1="25" x2="97" y2="14" strokeWidth="2.5" className={curve} />
            <line x1="60" y1="31" x2="97" y2="42" strokeWidth="2.5" className={curve} />
            <circle cx="100" cy="13" r="2.6" className="fill-orange-600 dark:fill-orange-400" stroke="none" />
            <circle cx="100" cy="43" r="2.6" className="fill-orange-600 dark:fill-orange-400" stroke="none" />
          </g>
        )}
        {type === 'precession' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="56" y1="10" x2="56" y2="50" strokeWidth="1.5" className={axis} />
            <path d="M 52 14 L 56 7 L 60 14" strokeWidth="2" className={axis} />
            <ellipse cx="56" cy="41" rx="27" ry="8" strokeWidth="1.5" strokeDasharray="5 4" className={axis} />
            <line x1="56" y1="41" x2="78" y2="36" strokeWidth="3" className={curve} />
            <path d="M 73.5 39.5 L 79 35 L 79.5 41.5" strokeWidth="2.5" className={curve} />
          </g>
        )}
        {type === 'addition' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="16" y1="46" x2="46" y2="19" strokeWidth="2.5" className={curve} />
            <line x1="16" y1="46" x2="56" y2="35" strokeWidth="2.5" className={curve} />
            <line x1="46" y1="19" x2="56" y2="35" strokeWidth="1.5" strokeDasharray="4 3" className={axis} />
            <line x1="16" y1="46" x2="86" y2="11" strokeWidth="3.2" className={curve} />
            <path d="M 79.5 15 L 87 10 L 86 18.5" strokeWidth="2.5" className={curve} />
          </g>
        )}
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 320 150" className={cn('h-auto w-full select-none', className)} role="img" aria-label={CH4_FIG_ARIA[type]}>
      {/* Ejes comunes para las figuras que los usan */}
      {(type === 'spherical-well' || type === 'coulomb') && (
        <g fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={axis}>
          <line x1="34" y1="14" x2="34" y2="134" />
          <path d="M 30 20 L 34 12 L 38 20" />
          <line x1="26" y1="130" x2="308" y2="130" />
          <path d="M 302 126 L 310 130 L 302 134" />
        </g>
      )}
      {type === 'spherical-well' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="40" y="22" fontSize="10" fontStyle="italic" className={textCls}>V(r)</text>
          <text x="298" y="145" fontSize="10" fontStyle="italic" textAnchor="middle" className={textCls}>r</text>
          <line x1="70" y1="96" x2="232" y2="96" strokeWidth="3" className={curve} />
          <line x1="70" y1="90" x2="70" y2="102" strokeWidth="2.5" className={curve} />
          <line x1="232" y1="96" x2="232" y2="26" strokeWidth="3" className={curve} />
          <path d="M 226 34 L 232 24 L 238 34" strokeWidth="2.5" className={curve} />
          <text x="70" y="144" fontSize="10" textAnchor="middle" className={textCls}>0</text>
          <text x="232" y="144" fontSize="10" fontStyle="italic" textAnchor="middle" className={textCls}>a</text>
          <text x="150" y="88" fontSize="9.5" textAnchor="middle" className="fill-orange-700 dark:fill-orange-300">V = 0</text>
        </g>
      )}
      {type === 'coulomb' && (
        <g>
          <text x="40" y="22" fontSize="10" fontStyle="italic" className={textCls}>V(r)</text>
          <text x="298" y="145" fontSize="10" fontStyle="italic" textAnchor="middle" className={textCls}>r</text>
          <line x1="34" y1="30" x2="300" y2="30" strokeWidth="1.5" strokeDasharray="7 5" className={axis} />
          <text x="290" y="25" fontSize="9.5" textAnchor="end" className={textCls}>V = 0</text>
          <path d="M 66 126 C 120 116 162 78 202 52 S 276 34 300 32.5" fill="none" strokeWidth="3" strokeLinecap="round" className={curve} />
          <text x="120" y="70" fontSize="10" fontStyle="italic" className="fill-orange-700 dark:fill-orange-300">−e²/4πε₀r</text>
        </g>
      )}
      {type === 'ladder' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="150" y="16" fontSize="10" fontStyle="italic" textAnchor="middle" className={textCls}>mħ (con l = 2)</text>
          <line x1="150" y1="24" x2="150" y2="132" strokeWidth="1.5" className={axis} />
          {[
            { y: 32, label: '+2' }, { y: 52, label: '+1' }, { y: 72, label: '0' },
            { y: 92, label: '−1' }, { y: 112, label: '−2' },
          ].map(({ y, label }) => (
            <g key={label}>
              <line x1="128" y1={y} x2="172" y2={y} strokeWidth="3" className={curve} />
              <text x="118" y={y + 3.5} fontSize="10" textAnchor="end" className={textCls}>{label}</text>
            </g>
          ))}
          <path d="M 196 106 L 196 40" strokeWidth="2.2" className={curve} />
          <path d="M 191 46 L 196 36 L 201 46" strokeWidth="2.2" className={curve} />
          <text x="206" y="75" fontSize="11" fontStyle="italic" className="fill-orange-700 dark:fill-orange-300">L₊</text>
          <path d="M 104 40 L 104 106" strokeWidth="2.2" className={curve} />
          <path d="M 99 100 L 104 110 L 109 100" strokeWidth="2.2" className={curve} />
          <text x="94" y="75" fontSize="11" fontStyle="italic" textAnchor="end" className="fill-orange-700 dark:fill-orange-300">L₋</text>
        </g>
      )}
      {type === 'spinor' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="160" y="16" fontSize="10" fontStyle="italic" textAnchor="middle" className={textCls}>z</text>
          <circle cx="160" cy="76" r="44" strokeWidth="1.6" className={axis} />
          <ellipse cx="160" cy="76" rx="44" ry="15" strokeWidth="1.3" strokeDasharray="5 4" className={axis} />
          <line x1="160" y1="26" x2="160" y2="126" strokeWidth="1.3" className={axis} />
          <line x1="160" y1="76" x2="196" y2="44" strokeWidth="3.2" className={curve} />
          <path d="M 189.5 49 L 198 42 L 197 52" strokeWidth="2.6" className={curve} />
          <text x="204" y="40" fontSize="11" fontStyle="italic" className="fill-orange-700 dark:fill-orange-300">|χ⟩</text>
          <text x="140" y="140" fontSize="9.5" textAnchor="middle" className={textCls}>espín ½: dos componentes</text>
        </g>
      )}
      {type === 'stern-gerlach' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="28" cy="75" r="4" className="fill-orange-600 dark:fill-orange-400" stroke="none" />
          <text x="28" y="94" fontSize="9.5" textAnchor="middle" className={textCls}>horno</text>
          <line x1="33" y1="75" x2="86" y2="75" strokeWidth="2.5" className={curve} />
          <rect x="86" y="40" width="52" height="70" strokeWidth="1.8" className={axis} />
          <text x="112" y="34" fontSize="10" textAnchor="middle" className={textCls}>N</text>
          <text x="112" y="122" fontSize="10" textAnchor="middle" className={textCls}>S</text>
          <line x1="138" y1="66" x2="268" y2="50" strokeWidth="2.5" className={curve} />
          <line x1="138" y1="84" x2="268" y2="100" strokeWidth="2.5" className={curve} />
          <line x1="282" y1="34" x2="282" y2="116" strokeWidth="1.8" className={axis} />
          <circle cx="276" cy="48" r="3.5" className="fill-orange-600 dark:fill-orange-400" stroke="none" />
          <circle cx="276" cy="102" r="3.5" className="fill-orange-600 dark:fill-orange-400" stroke="none" />
          <text x="270" y="38" fontSize="9.5" textAnchor="end" className="fill-orange-700 dark:fill-orange-300">m_s = +½</text>
          <text x="270" y="118" fontSize="9.5" textAnchor="end" className="fill-orange-700 dark:fill-orange-300">m_s = −½</text>
          <text x="296" y="76" fontSize="9.5" className={textCls} transform="rotate(90 296 76)">pantalla</text>
        </g>
      )}
      {type === 'precession' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="160" y="16" fontSize="11" fontStyle="italic" textAnchor="middle" className={textCls}>B</text>
          <line x1="160" y1="126" x2="160" y2="18" strokeWidth="1.6" className={axis} />
          <path d="M 154 24 L 160 14 L 166 24" strokeWidth="2" className={axis} />
          <ellipse cx="160" cy="96" rx="72" ry="22" strokeWidth="1.6" strokeDasharray="6 4" className={axis} />
          <line x1="160" y1="96" x2="224" y2="79" strokeWidth="3.2" className={curve} />
          <path d="M 217 84 L 226 77 L 225 87" strokeWidth="2.6" className={curve} />
          <text x="230" y="76" fontSize="11" fontStyle="italic" className="fill-orange-700 dark:fill-orange-300">⟨S⟩</text>
          <path d="M 96 90 C 98 82 104 78 112 76" strokeWidth="2" className={curve} />
          <path d="M 106 73 L 113 75.5 L 108 81" strokeWidth="2" className={curve} />
          <text x="86" y="106" fontSize="11" fontStyle="italic" className="fill-orange-700 dark:fill-orange-300">ω</text>
        </g>
      )}
      {type === 'addition' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <line x1="40" y1="118" x2="120" y2="52" strokeWidth="2.6" className={curve} />
          <path d="M 113 57 L 122 50 L 121 60" strokeWidth="2.2" className={curve} />
          <text x="112" y="42" fontSize="11" fontStyle="italic" className="fill-orange-700 dark:fill-orange-300">J₁</text>
          <line x1="40" y1="118" x2="130" y2="94" strokeWidth="2.6" className={curve} />
          <path d="M 122 94 L 133 93 L 126 102" strokeWidth="2.2" className={curve} />
          <text x="136" y="100" fontSize="11" fontStyle="italic" className="fill-orange-700 dark:fill-orange-300">J₂</text>
          <line x1="120" y1="52" x2="130" y2="94" strokeWidth="1.5" strokeDasharray="5 4" className={axis} />
          <line x1="40" y1="118" x2="212" y2="32" strokeWidth="3.2" className={curve} />
          <path d="M 204 37 L 214 30 L 213 40" strokeWidth="2.6" className={curve} />
          <text x="218" y="30" fontSize="11" fontStyle="italic" className="fill-orange-700 dark:fill-orange-300">J</text>
        </g>
      )}
    </svg>
  )
}

// Estrellas de dificultad técnica (1–3), convención de puntos.
function DifficultyStars({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400" title={`Dificultad técnica: ${n} de 3`}>
      {Array.from({ length: n }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" aria-hidden />)}
    </span>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// LISTA — los temas del capítulo 4 (§4.1–§4.4.3)
// ─────────────────────────────────────────────────────────────────────────────

export function Ch4TopicsList() {
  const { setView } = useUI()
  const { progress, masteredCount } = useCh4Progress()

  const topics = useMemo(() => [...CH4_TOPICS].sort((a, b) => a.order - b.order), [])

  const entries = Object.values(progress).filter(Boolean)
  const totalHintsUsed = entries.reduce((s, e) => s + (e?.hintsUsed ?? 0), 0)
  const totalDerivSteps = entries.reduce((s, e) => s + (e?.derivationSteps ?? 0), 0)
  const inCourse = entries.filter(e =>
    e && !e.mastered && (e.derivationSteps > 0 || e.hintsUsed > 0 || (e.questionsDone?.length ?? 0) > 0)
  ).length

  const total = topics.length
  const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
          <Orbit className="h-6 w-6 text-orange-600 dark:text-orange-400" /> Capítulo 4 · Griffiths
        </h1>
        <p className="text-sm font-semibold text-muted-foreground">Mecánica cuántica en tres dimensiones (§4.1–§4.4.3)</p>
        <p className="text-muted-foreground">
          Los <strong>siete temas del capítulo</strong>, del pozo esférico al espín y la suma de momentos angulares. Cada ficha trae
          la <strong>derivación guiada paso a paso</strong>, la escalera completa de <strong>pistas graduadas</strong> con su
          aplicación, los <strong>resultados clave</strong>, las <strong>preguntas típicas de examen</strong>, los errores que
          cuestan puntos y los <strong>puentes con el capítulo 2</strong>.
        </p>
      </header>

      {/* Panel de progreso */}
      <div className="space-y-3 rounded-xl border border-border bg-gradient-to-br from-card to-muted/30 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <svg viewBox="0 0 44 44" className="absolute inset-0 h-12 w-12 -rotate-90" aria-hidden>
                <circle cx="22" cy="22" r="19" fill="none" strokeWidth="4" className="stroke-muted" />
                <circle
                  cx="22" cy="22" r="19" fill="none" strokeWidth="4" strokeLinecap="round"
                  className="stroke-orange-500 transition-all duration-500"
                  strokeDasharray={2 * Math.PI * 19}
                  strokeDashoffset={2 * Math.PI * 19 * (1 - (total > 0 ? masteredCount / total : 0))}
                />
              </svg>
              <span className="font-mono text-xs font-bold text-orange-700 dark:text-orange-300">{pct}%</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                <BadgeCheck className="h-4 w-4 text-emerald-600" aria-hidden />
                {masteredCount} / {total || 7} temas dominados
              </div>
              <div className="text-[11px] text-muted-foreground">
                Marca «Ya lo domino» cuando puedas reproducir la derivación completa — se guarda en este navegador
              </div>
            </div>
          </div>
        </div>

        {/* Tira de estadísticas */}
        <div className="grid grid-cols-3 gap-2 border-t border-border/60 pt-3">
          <div title="Temas con actividad (pasos, pistas o preguntas) que aún no marcas como dominados" className="flex items-center gap-2.5 rounded-lg bg-amber-50/60 px-3 py-2 transition-colors hover:bg-amber-100/70 dark:bg-amber-950/20 dark:hover:bg-amber-950/40">
            <Activity className="h-4 w-4 shrink-0 text-amber-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-amber-700 dark:text-amber-300">{inCourse}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">en curso</div>
            </div>
          </div>
          <div title="Pistas graduadas reveladas entre todos los temas" className="flex items-center gap-2.5 rounded-lg bg-rose-50/60 px-3 py-2 transition-colors hover:bg-rose-100/70 dark:bg-rose-950/20 dark:hover:bg-rose-950/40">
            <Lightbulb className="h-4 w-4 shrink-0 text-rose-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-rose-700 dark:text-rose-300">{totalHintsUsed}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">pistas reveladas</div>
            </div>
          </div>
          <div title="Pasos de derivación guiada revelados en total" className="flex items-center gap-2.5 rounded-lg bg-orange-50/60 px-3 py-2 transition-colors hover:bg-orange-100/70 dark:bg-orange-950/20 dark:hover:bg-orange-950/40">
            <Footprints className="h-4 w-4 shrink-0 text-orange-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-orange-700 dark:text-orange-300">{totalDerivSteps}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">pasos de derivación</div>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de temas */}
      {total === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-10 text-center">
          <Orbit className="mx-auto h-8 w-8 text-muted-foreground/50" aria-hidden />
          <div className="mt-3 text-sm font-semibold">Los temas están en preparación</div>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Los siete temas del capítulo 4 (§4.1–§4.4.3) se están redactando en este momento. Vuelve a cargar en unos minutos.
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {topics.map(t => {
            const e = progress[t.id]
            return (
              <Ch4TopicCard
                key={t.id}
                t={t}
                mastered={!!e?.mastered}
                hintsUsed={e?.hintsUsed ?? 0}
                hintsTotal={t.hints.length}
                derivUsed={Math.min(e?.derivationSteps ?? 0, t.derivation.steps.length)}
                derivTotal={t.derivation.steps.length}
                onOpen={() => setView({ name: 'ch4-topic', topicId: t.id })}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

function Ch4TopicCard({ t, onOpen, mastered, hintsUsed, hintsTotal, derivUsed, derivTotal }: {
  t: Ch4Topic
  onOpen: () => void
  mastered: boolean
  hintsUsed: number
  hintsTotal: number
  derivUsed: number
  derivTotal: number
}) {
  return (
    <Card className={cn('cursor-pointer transition-colors hover:border-orange-400',
      mastered && 'border-emerald-300/70 bg-emerald-50/30 dark:border-emerald-800/70 dark:bg-emerald-950/20')}>
      <button
        type="button"
        className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xl"
        onClick={onOpen}
        aria-label={`Abrir el tema ${t.title}, sección ${t.sectionId}`}
      >
        <CardContent className="flex items-start gap-3.5 p-4">
          <div
            className="w-[104px] shrink-0 rounded-lg border border-orange-200/60 bg-gradient-to-br from-orange-50/70 to-amber-50/40 p-1.5 dark:border-orange-800/50 dark:from-orange-950/30 dark:to-amber-950/10"
            aria-hidden
          >
            <Ch4FigureGraph type={t.figure} />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="secondary" className="font-mono text-[10px]">§{t.sectionId}</Badge>
              <DifficultyStars n={t.difficulty} />
              {mastered && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300" title="Marcado como «Ya lo domino»">
                  <CheckCircle2 className="h-3 w-3" aria-hidden /> dominado
                </span>
              )}
              {hintsUsed > 0 && hintsTotal > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-300" title="Pistas graduadas reveladas en este tema">
                  <Lightbulb className="h-3 w-3" aria-hidden /> {hintsUsed}/{hintsTotal} pistas
                </span>
              )}
              {derivUsed > 0 && derivTotal > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-900/60 dark:text-violet-300" title="Pasos de la derivación guiada revelados">
                  <Footprints className="h-3 w-3" aria-hidden /> {derivUsed}/{derivTotal} derivación
                </span>
              )}
            </div>
            <div className="font-semibold leading-snug">{t.title}</div>
            <div className="line-clamp-2 text-xs leading-5 text-muted-foreground">{t.tagline}</div>
          </div>
          <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
        </CardContent>
      </button>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// DETALLE — la ficha completa de un tema
// ─────────────────────────────────────────────────────────────────────────────

export function Ch4TopicDetail({ topicId }: { topicId: string }) {
  const { setView } = useUI()
  const t = getCh4Topic(topicId)
  const { progress, setHintsUsed, toggleMastered } = useCh4Progress()
  const mastered = t ? !!progress[t.id]?.mastered : false
  // Destello temporal de la pista a la que lleva el enlace de una pregunta de examen.
  const [flashHint, setFlashHint] = useState<number | null>(null)

  // Registrar la visita para «Visto recientemente» (panel de inicio).
  useEffect(() => {
    if (t) recordView({ type: 'ch4-topic', id: t.id, title: t.title, sectionId: t.sectionId })
  }, [topicId])

  if (!t) {
    return (
      <div className="rounded-lg border border-border bg-muted/30 p-8 text-center">
        <div className="text-lg font-semibold">Tema no encontrado</div>
        <p className="mt-1 text-sm text-muted-foreground">El tema solicitado no existe en el registro del capítulo 4.</p>
      </div>
    )
  }

  // Anterior / siguiente dentro del orden del capítulo (§4.1 → §4.4.3).
  const sorted = [...CH4_TOPICS].sort((a, b) => a.order - b.order)
  const idx = sorted.findIndex(x => x.id === t.id)
  const prev = idx > 0 ? sorted[idx - 1] : null
  const next = idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null

  // Prerrequisitos: temas del propio capítulo que conviene dominar antes.
  const prereqs = (t.prerequisites ?? [])
    .map(id => getCh4Topic(id))
    .filter((x): x is Ch4Topic => !!x)

  // Lleva a la pista que ataca una pregunta de examen: la revela si aún está
  // bloqueada, hace scroll suave y la destaca un instante.
  const goToHint = (hintIndex: number) => {
    const revealed = progress[t.id]?.hintsUsed ?? 0
    if (revealed <= hintIndex) setHintsUsed(t.id, hintIndex + 1)
    setFlashHint(hintIndex)
    window.setTimeout(() => {
      document.getElementById(`ch4-pista-${hintIndex}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 90)
    window.setTimeout(() => setFlashHint(f => (f === hintIndex ? null : f)), 2600)
  }

  return (
    <div className="space-y-5">
      {/* Cabecera */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => setView({ name: 'ch4-topics' })}
            className="mt-1 rounded-md border border-border p-1.5 text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
            title="Volver a la lista de temas"
            aria-label="Volver a la lista de temas del capítulo 4"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="font-mono text-base font-bold text-orange-700 dark:text-orange-300">§{t.sectionId}</span>
              <span>·</span>
              <span>{CH4_SECTION_LABELS[t.sectionId] ?? 'Capítulo 4'}</span>
              <span>·</span>
              <span>dificultad</span>
              <DifficultyStars n={t.difficulty} />
            </div>
            <h1 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{t.title}</h1>
            <p className="mt-1 max-w-2xl text-xs leading-5 text-muted-foreground">{t.tagline}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => toggleMastered(t.id)}
          aria-pressed={mastered}
          className={cn('inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-1 focus-visible:ring-offset-background',
            mastered
              ? 'border-emerald-400 bg-emerald-100 text-emerald-800 shadow-sm dark:border-emerald-700 dark:bg-emerald-900 dark:text-emerald-100'
              : 'border-border text-muted-foreground hover:border-emerald-300 hover:text-emerald-700 dark:hover:text-emerald-300')}
          title={mastered ? 'Quitar la marca «Ya lo domino»' : 'Márcalo cuando puedas reproducir la derivación completa sin mirar'}
        >
          <Star className={cn('h-4 w-4', mastered && 'fill-current')} aria-hidden />
          {mastered ? '¡Ya lo domino!' : 'Ya lo domino'}
        </button>
      </div>

      {/* Prerrequisitos */}
      {prereqs.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-orange-300/70 bg-orange-50/30 px-3 py-2 text-xs dark:border-orange-800/60 dark:bg-orange-950/20">
          <span className="inline-flex items-center gap-1.5 font-semibold text-orange-800 dark:text-orange-200">
            <Link2 className="h-3.5 w-3.5" aria-hidden /> Antes te conviene:
          </span>
          {prereqs.map(p => (
            <button
              key={p.id}
              type="button"
              onClick={() => setView({ name: 'ch4-topic', topicId: p.id })}
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-300/60 bg-background px-2.5 py-1 font-medium text-foreground transition-colors hover:border-orange-400 hover:bg-orange-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 dark:border-orange-800/60 dark:hover:bg-orange-950/40"
              title={`Abrir el tema prerrequisito: ${p.title}`}
            >
              <span className="font-mono text-[10px] text-orange-700 dark:text-orange-300">§{p.sectionId}</span>
              <span>{p.title}</span>
            </button>
          ))}
        </div>
      )}

      {/* Idea física */}
      <Card className="border-orange-300/60 bg-gradient-to-br from-orange-50/50 to-amber-50/30 dark:border-orange-800/60 dark:from-orange-950/20 dark:to-amber-950/10">
        <CardContent className="space-y-4 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-orange-200/60 pb-3 dark:border-orange-800/50">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-orange-700 dark:text-orange-300">
              <Lightbulb className="h-4 w-4" aria-hidden /> Idea física
            </div>
            <span className="text-[10px] text-muted-foreground">por qué importa y cuándo cae en examen</span>
          </div>
          <BookMarkdown text={t.vignette} />
          <div className="flex justify-center rounded-xl border border-orange-200/50 bg-background/70 p-3 dark:border-orange-800/40 sm:p-4">
            <Ch4FigureGraph type={t.figure} large className="max-w-md" />
          </div>
        </CardContent>
      </Card>

      {/* El montaje */}
      <Card>
        <CardContent className="space-y-3 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-orange-700 dark:text-orange-300">
              <DraftingIcon /> El montaje
            </div>
            <span className="text-[10px] text-muted-foreground">los objetos, las ecuaciones y las condiciones del tema</span>
          </div>
          <div className="space-y-2.5">
            {t.setup.map((block, i) => <BookMarkdown key={i} text={block} />)}
          </div>
        </CardContent>
      </Card>

      {/* Derivación guiada */}
      <Ch4DerivationSection t={t} />

      {/* Resultados clave */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden /> Resultados clave
          </div>
          <span className="text-[10px] text-muted-foreground">lo que hay que saber escribir en el examen</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {t.keyResults.map((kr, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(i * 0.03, 0.2) }}
              className="min-w-0 rounded-lg border border-border bg-card p-3.5"
            >
              <div className="text-[10px] font-bold uppercase tracking-wide text-orange-700 dark:text-orange-300">{kr.label}</div>
              <div className="mt-1.5 overflow-x-auto py-0.5 text-center">
                <BlockMath math={kr.latex} />
              </div>
              {kr.note && <div className="mt-1.5 border-t border-border/50 pt-1.5 text-[11.5px] leading-5 text-muted-foreground">{kr.note}</div>}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pistas graduadas */}
      <Ch4HintsSection t={t} flash={flashHint} />

      {/* Preguntas típicas de examen */}
      <Ch4ExamQuestionsSection t={t} onGoToHint={goToHint} />

      {/* Errores comunes */}
      <Card className="border-rose-300/50 dark:border-rose-800/50">
        <CardContent className="space-y-2.5 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">
              <XCircle className="h-4 w-4" aria-hidden /> Errores comunes
            </div>
            <span className="text-[10px] text-muted-foreground">lo que cuesta puntos en este tema</span>
          </div>
          <ul className="space-y-2">
            {t.commonMistakes.map((m, i) => (
              <li key={i} className="flex items-start gap-2.5 rounded-lg border border-rose-200/60 bg-rose-50/40 p-2.5 dark:border-rose-900/40 dark:bg-rose-950/20">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500 dark:text-rose-400" aria-hidden />
                <BookMarkdown text={m} className="text-[13px] leading-6" />
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Puentes con el capítulo 2 */}
      <Ch2ConnectionsSection t={t} />

      {/* Guía de uso */}
      <div className="flex items-start gap-2.5 rounded-lg border border-orange-300/60 bg-orange-50/60 p-4 text-[13px] leading-6 text-muted-foreground dark:border-orange-800 dark:bg-orange-950/30">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange-600 dark:text-orange-400" aria-hidden />
        <div>
          Forma de estudio: intenta cada paso de la <strong>derivación guiada</strong> con lápiz y papel antes de
          revelarlo; pide una <strong>pista</strong> solo cuando tu intento se haya atascado de verdad; despliega la
          <strong> aplicación paso a paso</strong> para ver la técnica aplicada a este tema; y marca
          <strong> «Ya lo domino»</strong> cuando puedas reproducir la derivación completa sin mirar.
          Todo tu progreso (pasos, pistas, preguntas y dominio) se guarda en este navegador.
        </div>
      </div>

      {/* Anterior / siguiente */}
      <div className="flex items-stretch justify-between gap-3 pt-1">
        {prev ? (
          <button
            type="button"
            onClick={() => setView({ name: 'ch4-topic', topicId: prev.id })}
            className="group flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border p-3 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
          >
            <ChevronLeft className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-muted-foreground">Anterior · §{prev.sectionId}</div>
              <div className="truncate text-sm font-medium">{prev.title}</div>
            </div>
          </button>
        ) : <div className="flex-1" />}
        {next ? (
          <button
            type="button"
            onClick={() => setView({ name: 'ch4-topic', topicId: next.id })}
            className="group flex min-w-0 flex-1 items-center justify-end gap-2 rounded-lg border border-border p-3 text-right transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-muted-foreground">Siguiente · §{next.sectionId}</div>
              <div className="truncate text-sm font-medium">{next.title}</div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden />
          </button>
        ) : <div className="flex-1" />}
      </div>
    </div>
  )
}

// Icono de compás (montaje) — mini componente para no repetir JSX.
function DraftingIcon() {
  return <Compass className="h-4 w-4" aria-hidden />
}

// ─────────────────────────────────────────────────────────────────────────────
// DERIVACIÓN GUIADA — stepper paso a paso persistido (localStorage).
// ─────────────────────────────────────────────────────────────────────────────

function Ch4DerivationSection({ t }: { t: Ch4Topic }) {
  const { progress, setDerivationSteps } = useCh4Progress()
  const total = t.derivation.steps.length
  const shown = Math.min(progress[t.id]?.derivationSteps ?? 0, total)
  const done = shown >= total

  const showStep = (n: number) => setDerivationSteps(t.id, Math.min(n, total))

  return (
    <div className="overflow-hidden rounded-xl border border-orange-300/60 bg-gradient-to-b from-orange-50/30 to-transparent dark:border-orange-800/70 dark:from-orange-950/20">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-orange-200/60 px-4 py-3 dark:border-orange-800/60">
        <div className="flex items-center gap-2 text-sm font-semibold text-orange-800 dark:text-orange-200">
          <Footprints className="h-4 w-4" aria-hidden /> Derivación guiada
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="font-mono" aria-live="polite">{shown}/{total}</span>
          {shown > 0 && (
            <button
              type="button"
              onClick={() => setDerivationSteps(t.id, 0)}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
              title="Ocultar todos los pasos y empezar de nuevo"
            >
              <RotateCcw className="h-3 w-3" aria-hidden /> reiniciar
            </button>
          )}
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="h-0.5 w-full bg-border/40" role="presentation">
        <div
          className="h-full bg-orange-400 transition-all duration-300"
          style={{ width: `${total > 0 ? (shown / total) * 100 : 0}%` }}
        />
      </div>

      <div className="space-y-2.5 px-4 py-3.5">
        <p className="text-[12.5px] leading-5 text-muted-foreground">{t.derivation.intro}</p>

        {/* Pasos en línea de tiempo */}
        <ol className="space-y-2">
          {t.derivation.steps.slice(0, shown).map((s, j) => (
            <motion.li
              key={j}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex gap-2.5"
            >
              {/* Carril: número + conector hacia el siguiente paso */}
              <div className="flex flex-col items-center pt-1" aria-hidden>
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 font-mono text-[10px] font-bold tabular-nums text-orange-700 dark:bg-orange-900/50 dark:text-orange-300">
                  {j + 1}
                </span>
                {(j < shown - 1 || !done) && (
                  <span className={cn('mt-1 w-px flex-1',
                    j < shown - 1 ? 'bg-border' : 'bg-gradient-to-b from-border/80 to-transparent')} />
                )}
              </div>
              <div className="min-w-0 flex-1 rounded-md border border-border/60 bg-card p-2.5 transition-colors hover:border-foreground/20">
                <div className="mb-1 text-[12px] font-semibold leading-4">{s.title}</div>
                <BookMarkdown text={s.text} className="text-[13px] leading-6" />
              </div>
            </motion.li>
          ))}
        </ol>

        {/* Control de revelado */}
        {!done ? (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => showStep(shown + 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/70 bg-orange-50/60 px-3 py-1.5 text-[11px] font-semibold text-orange-800 transition-all hover:border-orange-500 hover:bg-orange-100/70 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 dark:border-orange-800/60 dark:bg-orange-950/30 dark:text-orange-200 dark:hover:bg-orange-950/50"
              aria-label={`Revelar el paso ${Math.min(shown + 1, total)} de ${total} de la derivación`}
            >
              Siguiente paso ({Math.min(shown + 1, total)}/{total})
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => showStep(total)}
              className="text-[10.5px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
            >
              mostrar todos
            </button>
          </div>
        ) : (
          <p className="flex items-center gap-1.5 rounded-md border border-emerald-200/60 bg-emerald-50/30 px-2.5 py-1.5 text-[11.5px] leading-5 text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/20 dark:text-emerald-200">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
            Derivación completa — reprodúcela con lápiz y papel antes de darla por dominada.
          </p>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PISTAS GRADUADAS — escalera con 5 clases (reconocer → plantear → técnica →
// interpretar → verificar). Mismos estilos de clase que los potenciales.
// ─────────────────────────────────────────────────────────────────────────────

const C4_HINT_STYLES: Record<PotentialHintKind, {
  icon: typeof Compass
  border: string
  chip: string
  iconColor: string
  bar: string
  short: string
}> = {
  reconocimiento: {
    icon: Compass,
    border: 'border-l-amber-400',
    chip: 'bg-amber-100 dark:bg-amber-900/50',
    iconColor: 'text-amber-600 dark:text-amber-300',
    bar: 'bg-amber-400',
    short: 'Reconocer',
  },
  planteamiento: {
    icon: PenLine,
    border: 'border-l-violet-400',
    chip: 'bg-violet-100 dark:bg-violet-900/50',
    iconColor: 'text-violet-600 dark:text-violet-300',
    bar: 'bg-violet-400',
    short: 'Plantear',
  },
  tecnica: {
    icon: Wrench,
    border: 'border-l-teal-400',
    chip: 'bg-teal-100 dark:bg-teal-900/50',
    iconColor: 'text-teal-600 dark:text-teal-300',
    bar: 'bg-teal-400',
    short: 'Técnica',
  },
  interpretacion: {
    icon: Eye,
    border: 'border-l-rose-400',
    chip: 'bg-rose-100 dark:bg-rose-900/50',
    iconColor: 'text-rose-600 dark:text-rose-300',
    bar: 'bg-rose-400',
    short: 'Interpretar',
  },
  verificacion: {
    icon: BadgeCheck,
    border: 'border-l-emerald-400',
    chip: 'bg-emerald-100 dark:bg-emerald-900/50',
    iconColor: 'text-emerald-600 dark:text-emerald-300',
    bar: 'bg-emerald-400',
    short: 'Verificar',
  },
}

function Ch4HintsSection({ t, flash }: { t: Ch4Topic; flash: number | null }) {
  const { progress, setHintsUsed } = useCh4Progress()
  const revealed = progress[t.id]?.hintsUsed ?? 0
  const total = t.hints.length
  const allRevealed = revealed >= total

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-amber-300/60 bg-gradient-to-b from-amber-50/30 to-transparent dark:border-amber-800/70 dark:from-amber-950/20">
        {/* Cabecera */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/60 px-4 py-3 dark:border-amber-800/60">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
            <Lightbulb className="h-4 w-4" aria-hidden /> Pistas graduadas
          </div>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <span className="font-mono" aria-live="polite">{revealed}/{total}</span>
            {revealed > 0 && (
              <button
                type="button"
                onClick={() => setHintsUsed(t.id, 0)}
                className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
                title="Ocultar todas las pistas y empezar de nuevo"
              >
                <RotateCcw className="h-3 w-3" aria-hidden /> reiniciar
              </button>
            )}
          </div>
        </div>

        {/* Filosofía */}
        <p className="px-4 py-2.5 text-[12.5px] leading-5 text-muted-foreground">
          La escalera completa de este tema: <strong>reconoce</strong> la situación → <strong>plántalo</strong>{' '}
          (objetos y condiciones) → aplica la <strong>técnica</strong> → <strong>interpreta</strong> el resultado →{' '}
          <strong>verifica</strong>. Cada pista trae además su <strong>aplicación paso a paso</strong> a este tema:
          despliégala solo cuando tu propio intento se haya atascado de verdad.
        </p>

        {/* Peldaños */}
        <div className="space-y-2 px-4 pb-4">
          {t.hints.map((h, i) => {
            const meta = C4_HINT_STYLES[h.kind]
            const Icon = meta.icon
            if (i < revealed) {
              return (
                <motion.div
                  key={h.id}
                  id={`ch4-pista-${i}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn('rounded-lg border border-l-[3px] bg-card p-3 transition-shadow duration-500', meta.border,
                    flash === i && 'ring-2 ring-rose-400/80 ring-offset-2 ring-offset-background')}
                >
                  <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full', meta.chip)}>
                      <Icon className={cn('h-3 w-3', meta.iconColor)} aria-hidden />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                      Pista {i + 1} · {meta.short}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-foreground/90">{h.title}</span>
                    {h.application && (
                      <span className="shrink-0 font-mono text-[9.5px] text-muted-foreground/70" title="Pasos de la aplicación de esta pista">
                        +{h.application.steps.length} pasos
                      </span>
                    )}
                  </div>
                  <BookMarkdown text={h.text} />
                  {h.application && (
                    <Ch4HintApplication topicId={t.id} hintIndex={i} app={h.application} meta={meta} />
                  )}
                </motion.div>
              )
            }
            if (i === revealed) {
              // El siguiente peldaño: botón de revelado explícito.
              return (
                <button
                  key={h.id}
                  id={`ch4-pista-${i}`}
                  type="button"
                  onClick={() => setHintsUsed(t.id, i + 1)}
                  className="group flex w-full items-center gap-3 rounded-lg border border-dashed border-amber-400/70 bg-amber-50/30 p-3 text-left transition-colors hover:border-amber-500 hover:bg-amber-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:border-amber-800/60 dark:bg-amber-950/20 dark:hover:bg-amber-950/40"
                  aria-label={`Mostrar pista ${i + 1} de ${total}: ${meta.short}`}
                >
                  <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full', meta.chip)}>
                    <Icon className={cn('h-4 w-4', meta.iconColor)} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-amber-900 dark:text-amber-100">
                      Mostrar pista {i + 1} · {meta.short}
                    </span>
                    <span className="block text-[11px] leading-4 text-muted-foreground">
                      {POTENTIAL_KIND_META[h.kind].description}
                    </span>
                  </span>
                  <Lightbulb className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:scale-110" aria-hidden />
                </button>
              )
            }
            // Peldaños futuros: bloqueados.
            return (
              <div
                key={h.id}
                id={`ch4-pista-${i}`}
                className="flex items-center gap-3 rounded-lg border border-dashed border-border/60 bg-muted/20 p-3 opacity-60"
                aria-label={`Pista ${i + 1} de ${total} (bloqueada)`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Lock className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                </span>
                <span className="text-[13px] font-medium text-muted-foreground">
                  Pista {i + 1} · {i === revealed + 1 ? meta.short : '?????'}
                </span>
              </div>
            )
          })}

          {allRevealed && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-300/50 bg-emerald-50/30 px-3 py-2 text-[12.5px] text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/20 dark:text-emerald-200">
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
              Toda la escalera está a la vista: cierra la ficha, reproduce la derivación con lápiz y papel y{' '}
              <strong>marca «Ya lo domino»</strong> cuando salga sin mirar.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// APLICACIÓN de una pista a ESTE tema: stepper paso a paso persistido por
// (topicId, hintIndex) — réplica del HintApplication de book-potentials-view.
// ─────────────────────────────────────────────────────────────────────────────

function Ch4HintApplication({ topicId, hintIndex, app, meta }: {
  topicId: string
  hintIndex: number
  app: NonNullable<PotentialHint['application']>
  meta: (typeof C4_HINT_STYLES)[PotentialHintKind]
}) {
  const { progress, setAppSteps } = useCh4Progress()
  const [open, setOpen] = useState(false)
  const total = app.steps.length
  // Estado derivado del progreso persistido (clamp por si cambia el contenido).
  const shown = Math.min(progress[topicId]?.appSteps?.[hintIndex] ?? 0, total)
  const done = shown >= total
  const KindIcon = meta.icon
  const showStep = (n: number | ((prev: number) => number)) =>
    setAppSteps(topicId, hintIndex, prev => Math.min(typeof n === 'function' ? n(prev) : n, total))

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => { setOpen(true); if (shown === 0) showStep(1) }}
        className="group inline-flex items-center gap-1.5 rounded-full border border-dashed border-border bg-muted/30 px-3 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/60 hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
        aria-expanded={false}
        aria-label={`Desplegar la aplicación de la pista ${hintIndex + 1} a este tema, ${total} pasos`}
      >
        <PlayCircle className="h-3.5 w-3.5 transition-transform group-hover:scale-110" aria-hidden />
        Aplicación a este tema · {total} pasos
        {shown > 0 && <span className="font-mono tabular-nums">({shown}/{total})</span>}
        <ChevronDown className="h-3 w-3" aria-hidden />
      </button>
    )
  }

  return (
    <div className={cn('mt-2.5 overflow-hidden rounded-lg border border-l-[3px] bg-muted/20', meta.border)}>
      {/* Cabecera del desplegable */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-border/60 px-3 py-2">
        <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
          <span className={cn('flex h-4 w-4 shrink-0 items-center justify-center rounded-full', meta.chip)}>
            <KindIcon className={cn('h-2.5 w-2.5', meta.iconColor)} aria-hidden />
          </span>
          <span className="truncate">Aplicación de la pista {hintIndex + 1} · {meta.short}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="font-mono text-[10px] tabular-nums text-muted-foreground" aria-live="polite">
            {shown}/{total}
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
            aria-label="Plegar la aplicación"
          >
            <ChevronUp className="h-3 w-3" aria-hidden /> plegar
          </button>
        </div>
      </div>

      {/* Barra de progreso de los pasos */}
      <div className="h-0.5 w-full bg-border/40" role="presentation">
        <div
          className={cn('h-full transition-all duration-300', meta.bar)}
          style={{ width: `${total > 0 ? (shown / total) * 100 : 0}%` }}
        />
      </div>

      {/* Intro puente + pasos en línea de tiempo */}
      <div className="space-y-2.5 px-3 py-3">
        {app.intro && (
          <p className="text-[12.5px] leading-6 text-muted-foreground">{app.intro}</p>
        )}
        <ol className="space-y-2">
          {app.steps.slice(0, shown).map((s, j) => (
            <motion.li
              key={j}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex gap-2.5"
            >
              <div className="flex flex-col items-center pt-1" aria-hidden>
                <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold tabular-nums', meta.chip, meta.iconColor)}>
                  {j + 1}
                </span>
                {(j < shown - 1 || !done) && (
                  <span className={cn('mt-1 w-px flex-1',
                    j < shown - 1 ? 'bg-border' : 'bg-gradient-to-b from-border/80 to-transparent')} />
                )}
              </div>
              <div className="min-w-0 flex-1 rounded-md border border-border/60 bg-card p-2.5 transition-colors hover:border-foreground/20">
                <div className="mb-1 text-[12px] font-semibold leading-4">{s.title}</div>
                <BookMarkdown text={s.text} className="text-[13px] leading-6" />
              </div>
            </motion.li>
          ))}
        </ol>

        {/* Control de revelado: un paso cada vez */}
        {!done ? (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => showStep(prev => prev + 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 bg-amber-50/60 px-3 py-1.5 text-[11px] font-semibold text-amber-800 transition-all hover:border-amber-500 hover:bg-amber-100/70 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50"
              aria-label={`Revelar el paso ${Math.min(shown + 1, total)} de ${total}`}
            >
              Siguiente paso ({Math.min(shown + 1, total)}/{total})
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => showStep(total)}
              className="text-[10.5px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
            >
              mostrar todos
            </button>
          </div>
        ) : (
          <p className="flex items-center gap-1.5 rounded-md border border-emerald-200/60 bg-emerald-50/30 px-2.5 py-1.5 text-[11.5px] leading-5 text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/20 dark:text-emerald-200">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
            Aplicación completa — ahora reproduce estos pasos con lápiz y papel antes de pasar a la siguiente pista.
          </p>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PREGUNTAS TÍPICAS DE EXAMEN — checklist persistido + enlace a la pista
// que ataca cada pregunta (scroll suave + destello).
// ─────────────────────────────────────────────────────────────────────────────

function Ch4ExamQuestionsSection({ t, onGoToHint }: { t: Ch4Topic; onGoToHint: (hintIndex: number) => void }) {
  const { progress, toggleQuestion } = useCh4Progress()
  const doneSet = new Set(progress[t.id]?.questionsDone ?? [])
  const done = t.examQuestions.filter(q => doneSet.has(q.id)).length

  return (
    <Card>
      <CardContent className="space-y-2.5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-orange-700 dark:text-orange-300">
            <GraduationCap className="h-4 w-4" aria-hidden /> Preguntas típicas de examen
          </div>
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground" aria-live="polite">
            {done}/{t.examQuestions.length} listas
          </span>
        </div>
        <p className="text-[12px] leading-5 text-muted-foreground">
          Marca cada pregunta cuando sepas responderla de principio a fin — el enlace «pista» lleva directo a la
          pista que enseña a atacarla.
        </p>
        <ul className="space-y-2">
          {t.examQuestions.map((q, i) => {
            const domId = `${t.id}-q-${q.id}`
            const hintTarget = q.hintIndex !== undefined && q.hintIndex >= 0 && q.hintIndex < t.hints.length ? q.hintIndex : null
            return (
              <li
                key={q.id}
                className={cn('flex items-start gap-2.5 rounded-lg border p-3 transition-colors',
                  doneSet.has(q.id)
                    ? 'border-emerald-300/60 bg-emerald-50/30 dark:border-emerald-800/50 dark:bg-emerald-950/20'
                    : 'border-border bg-card hover:border-orange-300/60')}
              >
                <Checkbox
                  id={domId}
                  checked={doneSet.has(q.id)}
                  onCheckedChange={() => toggleQuestion(t.id, q.id)}
                  className="mt-1"
                  aria-label={`Pregunta ${i + 1}: ${q.q.replace(/\$[^$]*\$/g, '…')}`}
                />
                <label htmlFor={domId} className="min-w-0 flex-1 cursor-pointer">
                  <BookMarkdown text={q.q} className={cn('text-[13.5px] leading-6', doneSet.has(q.id) && 'opacity-60')} />
                </label>
                {hintTarget !== null && (
                  <button
                    type="button"
                    onClick={() => onGoToHint(hintTarget)}
                    className="mt-0.5 shrink-0 whitespace-nowrap rounded-full border border-dashed border-border px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors hover:border-amber-400 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:hover:text-amber-300"
                    title={`Ir a la pista ${hintTarget + 1}, que ataca esta pregunta`}
                  >
                    → pista {hintTarget + 1}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PUENTES CON EL CAPÍTULO 2 — tarjetas que navegan al potencial del libro o a
// la lista de problemas de la sección conectada.
// ─────────────────────────────────────────────────────────────────────────────

function Ch2ConnectionsSection({ t }: { t: Ch4Topic }) {
  const { setView } = useUI()
  const conns = t.ch2Connections ?? []

  if (conns.length === 0) return null

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Link2 className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden /> Puente con el Capítulo 2
        </div>
        <span className="text-[10px] text-muted-foreground">lo de antes que este tema reutiliza</span>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {conns.map((c, i) => {
          const pot = BOOK_POTENTIALS.find(p => p.sectionId === c.sectionId)
          return (
            <div
              key={i}
              className="rounded-lg border border-teal-200/60 bg-teal-50/20 p-3 dark:border-teal-800/50 dark:bg-teal-950/20"
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                <BookMarked className="h-3.5 w-3.5" aria-hidden /> Capítulo 2 · §{c.sectionId}
                {pot && <span className="truncate font-normal text-muted-foreground">— {pot.title}</span>}
              </div>
              <p className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">{c.note}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {pot && (
                  <button
                    type="button"
                    onClick={() => setView({ name: 'book-potential', potentialId: pot.id })}
                    className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/70 px-2.5 py-1 text-[11px] font-medium text-teal-700 transition-colors hover:bg-teal-100/70 hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/50 dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-950/50"
                    aria-label={`Abrir el potencial del libro: ${pot.title}`}
                  >
                    <BookMarked className="h-3 w-3" aria-hidden /> abrir el potencial
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setView({ name: 'book-problems', sectionId: c.sectionId })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-teal-400 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/50 dark:hover:text-teal-300"
                  aria-label={`Abrir los problemas del libro de la sección ${c.sectionId}`}
                >
                  <ListChecks className="h-3 w-3" aria-hidden /> problemas de §{c.sectionId}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
