'use client'

// ════════════════════════════════════════════════════════════════════════════
// «CAPÍTULO 5 — GRIFFITHS» — Partículas idénticas (§5.1–§5.4)
// ════════════════════════════════════════════════════════════════════════════
// Los siete temas del capítulo 5 — la cadena completa de la pregunta 3 del
// examen (lunes 2026-12-07, 17:00–19:00): «partículas idénticas: distinguibles,
// bosones, fermiones». Lista de tarjetas con figura SVG + ficha completa
// (idea física, montaje, derivación guiada paso a paso, resultados clave,
// escalera de pistas graduadas con aplicación paso a paso, preguntas de
// examen, errores comunes, prerrequisitos — propios o del capítulo 4 — y
// puentes con el capítulo 2). Reutiliza el sistema visual de
// book-potentials-view (BookMarkdown, escalera de pistas, stepper) y la
// persistencia de ch5-progress (localStorage). Acento visual: rosa.
// ════════════════════════════════════════════════════════════════════════════

import { useEffect, useMemo, useState } from 'react'
import { useUI } from '@/lib/store'
import { BOOK_POTENTIALS, POTENTIAL_KIND_META } from '@/data/book-potentials'
import type { PotentialHint, PotentialHintKind } from '@/data/book-potentials'
import {
  CH5_TOPICS, CH5_SECTION_LABELS, getCh5Topic, totalCh5AppSteps,
} from '@/data/ch5-topics'
import type { Ch5Topic, Ch5Figure } from '@/data/ch5-topics'
import { getCh4Topic } from '@/data/ch4-topics'
import { useCh5Progress } from '@/lib/ch5-progress'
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
  Users, ArrowLeft, ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  Star, CheckCircle2, Lock, Lightbulb, RotateCcw, PlayCircle, BadgeCheck,
  Compass, PenLine, Wrench, Eye, Footprints, Activity, XCircle,
  GraduationCap, Award, Info, Link2, BookMarked, ListChecks,
} from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// Figuras SVG de cada tema (Ch5Figure).
// Versión pequeña (tarjetas de la lista) y grande (detalle, con ejes y labels).
// ─────────────────────────────────────────────────────────────────────────────

const CH5_FIG_ARIA: Record<Ch5Figure, string> = {
  'two-particles': 'Figura: dos partículas con sus vectores de posición r₁ y r₂, el centro de masa R y la separación relativa r = r₁ − r₂',
  'exchange': 'Figura: el operador de intercambio que permuta las dos partículas, con autovalores λ = +1 (bosones) y λ = −1 (fermiones)',
  'well-pair': 'Figura: pozo infinito con dos partículas, una en el nivel n = 1 y otra en el nivel n = 2, con la energía del base E₁₂ = 5E₁',
  'spin-space': 'Figura: singlete (dos electrones en el mismo nivel con espines opuestos) frente a triplete (niveles distintos con espines alineados)',
  'fermi-sea': 'Figura: el mar de Fermi, estados de energía llenos de dos en dos (↑ y ↓) hasta la energía de Fermi E_F',
  'bands': 'Figura: bandas de energías permitidas separadas por gaps prohibidos en un potencial periódico (el peine de deltas)',
  'blackbody': 'Figura: el espectro de cuerpo negro de Planck, una campana con el máximo de desplazamiento de Wien',
}

function Ch5FigureGraph({ type, large = false, className }: {
  type: Ch5Figure
  large?: boolean
  className?: string
}) {
  const curve = 'stroke-rose-600 dark:stroke-rose-400'
  const axis = 'stroke-muted-foreground/40'
  const textCls = 'fill-muted-foreground'
  const roseText = 'fill-rose-700 dark:fill-rose-300'
  const roseFill = 'fill-rose-600 dark:fill-rose-400'

  if (!large) {
    return (
      <svg viewBox="0 0 112 56" className={cn('h-auto w-full select-none', className)} role="img" aria-label={CH5_FIG_ARIA[type]}>
        {type === 'two-particles' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="76" cy="16" r="2.6" className={roseFill} stroke="none" />
            <circle cx="94" cy="40" r="2.6" className={roseFill} stroke="none" />
            <line x1="14" y1="30" x2="76" y2="16" strokeWidth="2.5" className={curve} />
            <line x1="14" y1="30" x2="94" y2="40" strokeWidth="2.5" className={curve} />
            <line x1="76" y1="16" x2="94" y2="40" strokeWidth="1.6" strokeDasharray="4 3" className={axis} />
            <circle cx="14" cy="30" r="2" className={textCls} stroke="none" />
          </g>
        )}
        {type === 'exchange' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="34" cy="28" r="3" className={roseFill} stroke="none" />
            <circle cx="78" cy="28" r="3" className={textCls} stroke="none" />
            <path d="M 38 24 C 50 8 62 8 74 24" strokeWidth="2.2" className={curve} />
            <path d="M 69.5 20.5 L 75 13.5 L 76 23" strokeWidth="2.2" className={curve} />
            <path d="M 74 32 C 62 48 50 48 38 32" strokeWidth="2.2" className={curve} />
            <path d="M 43 35.5 L 37 42.5 L 36 33" strokeWidth="2.2" className={curve} />
          </g>
        )}
        {type === 'well-pair' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="10" x2="22" y2="48" strokeWidth="3" className={curve} />
            <line x1="90" y1="10" x2="90" y2="48" strokeWidth="3" className={curve} />
            <line x1="22" y1="40" x2="90" y2="40" strokeWidth="2" className={axis} />
            <line x1="22" y1="24" x2="90" y2="24" strokeWidth="2.4" className={curve} />
            <line x1="22" y1="12" x2="90" y2="12" strokeWidth="2.4" className={curve} />
            <circle cx="46" cy="24" r="2.4" className={roseFill} stroke="none" />
            <circle cx="46" cy="12" r="2.4" className={roseFill} stroke="none" />
          </g>
        )}
        {type === 'spin-space' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="34" x2="44" y2="34" strokeWidth="2.4" className={curve} />
            <path d="M 36 28 L 36 40 M 33 31.5 L 36 27 L 39 31.5" strokeWidth="1.8" className={curve} />
            <path d="M 41 40 L 41 28 M 38 36.5 L 41 41 L 44 36.5" strokeWidth="1.8" className={curve} />
            <line x1="60" y1="22" x2="86" y2="22" strokeWidth="2.4" className={curve} />
            <line x1="60" y1="42" x2="86" y2="42" strokeWidth="2.4" className={curve} />
            <path d="M 76 16 L 76 28 M 73 19.5 L 76 15 L 79 19.5" strokeWidth="1.8" className={curve} />
            <path d="M 76 36 L 76 48 M 73 39.5 L 76 35 L 79 39.5" strokeWidth="1.8" className={curve} />
          </g>
        )}
        {type === 'fermi-sea' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="20" y1="6" x2="20" y2="50" strokeWidth="1.6" className={axis} />
            {[16, 23, 30, 37, 44].map(y => (
              <line key={y} x1="26" y1={y} x2="92" y2={y} strokeWidth="2.2" className={y <= 37 ? curve : axis} />
            ))}
            <circle cx="44" cy="37" r="2.2" className={roseFill} stroke="none" />
            <circle cx="58" cy="30" r="2.2" className={roseFill} stroke="none" />
            <circle cx="72" cy="23" r="2.2" className={roseFill} stroke="none" />
            <circle cx="86" cy="16" r="2.2" className={roseFill} stroke="none" />
            <line x1="14" y1="12" x2="98" y2="12" strokeWidth="1.6" strokeDasharray="5 4" className={axis} />
          </g>
        )}
        {type === 'bands' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="6" x2="14" y2="50" strokeWidth="1.6" className={axis} />
            <rect x="24" y="12" width="18" height="10" rx="2" strokeWidth="1.6" className={axis} />
            <rect x="52" y="22" width="18" height="10" rx="2" strokeWidth="1.6" className={axis} />
            <rect x="80" y="32" width="18" height="10" rx="2" strokeWidth="1.6" className={axis} />
            <line x1="24" y1="30" x2="42" y2="30" strokeWidth="2" className={curve} />
            <line x1="52" y1="40" x2="70" y2="40" strokeWidth="2" className={curve} />
            <line x1="80" y1="50" x2="98" y2="50" strokeWidth="2" className={curve} />
          </g>
        )}
        {type === 'blackbody' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="48" x2="100" y2="48" strokeWidth="1.6" className={axis} />
            <line x1="14" y1="48" x2="14" y2="8" strokeWidth="1.6" className={axis} />
            <path d="M 18 48 C 34 46 44 30 52 20 C 58 13 64 11 70 13 C 78 16 84 26 90 38" strokeWidth="2.6" className={curve} />
            <line x1="52" y1="48" x2="52" y2="18" strokeWidth="1.4" strokeDasharray="4 3" className={axis} />
          </g>
        )}
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 320 150" className={cn('h-auto w-full select-none', className)} role="img" aria-label={CH5_FIG_ARIA[type]}>
      {type === 'two-particles' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="30" y="132" fontSize="10" fontStyle="italic" className={textCls}>O</text>
          <circle cx="36" cy="118" r="3" className={textCls} stroke="none" />
          <line x1="36" y1="118" x2="150" y2="38" strokeWidth="2.6" className={curve} />
          <path d="M 143 44 L 152 36 L 152.5 47" strokeWidth="2.2" className={curve} />
          <line x1="36" y1="118" x2="234" y2="92" strokeWidth="2.6" className={curve} />
          <path d="M 226 92 L 237 90.5 L 231 99" strokeWidth="2.2" className={curve} />
          <line x1="150" y1="38" x2="234" y2="92" strokeWidth="1.6" strokeDasharray="6 4" className={axis} />
          <line x1="36" y1="118" x2="192" y2="65" strokeWidth="2.2" strokeDasharray="7 5" className={curve} />
          <path d="M 184 68 L 194 63.5 L 191.5 73" strokeWidth="2" className={curve} />
          <circle cx="150" cy="38" r="4.5" className={roseFill} stroke="none" />
          <circle cx="234" cy="92" r="4.5" className={roseFill} stroke="none" />
          <text x="150" y="28" fontSize="11" textAnchor="middle" className={roseText}>1 (m₁)</text>
          <text x="244" y="106" fontSize="11" textAnchor="middle" className={roseText}>2 (m₂)</text>
          <text x="86" y="66" fontSize="11" fontStyle="italic" className={roseText}>r₁</text>
          <text x="146" y="118" fontSize="11" fontStyle="italic" className={roseText}>r₂</text>
          <text x="106" y="82" fontSize="11" fontStyle="italic" className={textCls}>R</text>
          <text x="188" y="55" fontSize="10.5" fontStyle="italic" className={textCls}>r = r₁ − r₂</text>
          <text x="30" y="24" fontSize="9.5" className={textCls}>V(r) depende solo de r</text>
        </g>
      )}
      {type === 'exchange' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="160" y="16" fontSize="10" fontStyle="italic" textAnchor="middle" className={textCls}>P̂Ψ(r₁,r₂) = Ψ(r₂,r₁)</text>
          <circle cx="92" cy="76" r="6" className={roseFill} stroke="none" />
          <circle cx="228" cy="76" r="6" className={textCls} stroke="none" />
          <text x="92" y="98" fontSize="10" textAnchor="middle" className={textCls}>partícula 1</text>
          <text x="228" y="98" fontSize="10" textAnchor="middle" className={textCls}>partícula 2</text>
          <text x="92" y="60" fontSize="10" textAnchor="middle" className={roseText}>a</text>
          <text x="228" y="60" fontSize="10" textAnchor="middle" className={textCls}>b</text>
          <path d="M 102 68 C 130 30 190 30 218 68" strokeWidth="2.4" className={curve} />
          <path d="M 208 58 L 220 67 L 207 74" strokeWidth="2.2" className={curve} />
          <path d="M 218 84 C 190 122 130 122 102 84" strokeWidth="2.4" className={curve} />
          <path d="M 112 94 L 100 85 L 113 78" strokeWidth="2.2" className={curve} />
          <text x="160" y="45" fontSize="10" textAnchor="middle" className={textCls}>intercambio 1 ↔ 2</text>
          <text x="160" y="140" fontSize="10.5" textAnchor="middle" className={roseText}>λ = +1 bosones · λ = −1 fermiones</text>
        </g>
      )}
      {type === 'well-pair' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="160" y="16" fontSize="10" fontStyle="italic" textAnchor="middle" className={textCls}>dos fermiones en el mismo pozo</text>
          <line x1="70" y1="26" x2="70" y2="118" strokeWidth="3.5" className={curve} />
          <line x1="250" y1="26" x2="250" y2="118" strokeWidth="3.5" className={curve} />
          <line x1="70" y1="118" x2="250" y2="118" strokeWidth="2" className={axis} />
          <line x1="70" y1="104" x2="250" y2="104" strokeWidth="2.6" className={curve} />
          <line x1="70" y1="72" x2="250" y2="72" strokeWidth="2.6" className={curve} />
          <line x1="70" y1="40" x2="250" y2="40" strokeWidth="2" strokeDasharray="7 5" className={axis} />
          <path d="M 108 96 L 108 112 M 103 100 L 108 94 L 113 100" strokeWidth="2.2" className={curve} />
          <circle cx="108" cy="104" r="2.6" className={roseFill} stroke="none" />
          <path d="M 108 64 L 108 80 M 103 68 L 108 62 L 113 68" strokeWidth="2.2" className={curve} />
          <circle cx="108" cy="72" r="2.6" className={roseFill} stroke="none" />
          <text x="262" y="108" fontSize="10.5" className={roseText}>n = 1</text>
          <text x="262" y="76" fontSize="10.5" className={roseText}>n = 2</text>
          <text x="262" y="44" fontSize="10.5" className={textCls}>n = 3</text>
          <text x="160" y="136" fontSize="10.5" textAnchor="middle" className={roseText}>E₁₂ = (1² + 2²)E₁ = 5E₁</text>
        </g>
      )}
      {type === 'spin-space' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="80" y="18" fontSize="10" textAnchor="middle" className={roseText}>singlete (S = 0)</text>
          <line x1="30" y1="30" x2="130" y2="30" strokeWidth="2.6" className={curve} />
          <path d="M 62 34 L 62 78 M 55 41 L 62 30 L 69 41" strokeWidth="2.2" className={curve} />
          <path d="M 86 74 L 86 30 M 79 67 L 86 78 L 93 67" strokeWidth="2.2" className={curve} />
          <text x="80" y="100" fontSize="9.5" textAnchor="middle" className={textCls}>ambos en el mismo n:</text>
          <text x="80" y="112" fontSize="9.5" textAnchor="middle" className={textCls}>espacial simétrica</text>
          <text x="240" y="18" fontSize="10" textAnchor="middle" className={roseText}>triplete (S = 1)</text>
          <line x1="190" y1="28" x2="290" y2="28" strokeWidth="2.6" className={curve} />
          <line x1="190" y1="64" x2="290" y2="64" strokeWidth="2.6" className={curve} />
          <path d="M 222 34 L 222 50 M 215 41 L 222 30 L 229 41" strokeWidth="2.2" className={curve} />
          <path d="M 248 30 L 248 46 M 241 37 L 248 26 L 255 37" strokeWidth="2.2" className={curve} />
          <text x="240" y="100" fontSize="9.5" textAnchor="middle" className={textCls}>niveles distintos:</text>
          <text x="240" y="112" fontSize="9.5" textAnchor="middle" className={textCls}>espacial antisimétrica</text>
          <text x="160" y="138" fontSize="10.5" textAnchor="middle" className={roseText}>electrón completo: Ψ(r)·χ(s)</text>
        </g>
      )}
      {type === 'fermi-sea' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="160" y="16" fontSize="10" fontStyle="italic" textAnchor="middle" className={textCls}>E</text>
          <line x1="42" y1="24" x2="42" y2="130" strokeWidth="1.6" className={axis} />
          {[36, 52, 68, 84, 100, 116].map(y => (
            <line key={y} x1="58" y1={y} x2="296" y2={y} strokeWidth={y <= 84 ? 2.4 : 2} className={y <= 84 ? curve : axis} />
          ))}
          {[[80, 84], [80, 68], [128, 100], [128, 84], [176, 116], [176, 100], [224, 84], [224, 68], [272, 52], [272, 36]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.8" className={roseFill} stroke="none" />
          ))}
          <line x1="34" y1="68" x2="304" y2="68" strokeWidth="1.8" strokeDasharray="7 5" className={axis} />
          <text x="308" y="64" fontSize="11" fontStyle="italic" className={roseText} textAnchor="end">E_F</text>
          <text x="160" y="136" fontSize="10" textAnchor="middle" className={textCls}>llenado 2 por estado (↑ y ↓) · T → 0</text>
        </g>
      )}
      {type === 'bands' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="34" y="16" fontSize="10" fontStyle="italic" className={textCls}>E</text>
          <line x1="30" y1="22" x2="30" y2="118" strokeWidth="1.6" className={axis} />
          <rect x="48" y="34" width="34" height="14" rx="3" strokeWidth="1.8" className={axis} />
          <rect x="96" y="56" width="34" height="14" rx="3" strokeWidth="1.8" className={axis} />
          <rect x="144" y="34" width="34" height="14" rx="3" strokeWidth="1.8" className={axis} />
          <rect x="192" y="56" width="34" height="14" rx="3" strokeWidth="1.8" className={axis} />
          <rect x="240" y="30" width="52" height="18" rx="3" strokeWidth="1.8" className={axis} />
          <line x1="48" y1="41" x2="82" y2="41" strokeWidth="2" className={curve} />
          <line x1="96" y1="63" x2="130" y2="63" strokeWidth="2" className={curve} />
          <line x1="144" y1="41" x2="178" y2="41" strokeWidth="2" className={curve} />
          <line x1="192" y1="63" x2="226" y2="63" strokeWidth="2" className={curve} />
          <line x1="240" y1="39" x2="292" y2="39" strokeWidth="2" className={curve} />
          <text x="65" y="60" fontSize="8.5" textAnchor="middle" className={textCls}>gap</text>
          <text x="113" y="46" fontSize="8.5" textAnchor="middle" className={textCls}>gap</text>
          <text x="161" y="60" fontSize="8.5" textAnchor="middle" className={textCls}>gap</text>
          <text x="209" y="46" fontSize="8.5" textAnchor="middle" className={textCls}>gap</text>
          {[[56, 108], [72, 108], [88, 108], [104, 108], [120, 108], [136, 108], [152, 108], [168, 108], [184, 108], [200, 108], [216, 108], [232, 108], [248, 108], [264, 108], [280, 108]].map(([x, y]) => (
            <line key={`${x}-${y}`} x1={x} y1={y - 5} x2={x} y2={y + 5} strokeWidth="1.6" className={curve} />
          ))}
          <line x1="40" y1="108" x2="300" y2="108" strokeWidth="1.4" className={axis} />
          <text x="170" y="126" fontSize="9" textAnchor="middle" className={textCls}>peine de deltas: V(x) = −α Σ δ(x − jL)</text>
          <text x="56" y="28" fontSize="8.5" className={textCls}>banda</text>
          <text x="292" y="30" fontSize="8.5" textAnchor="end" className={textCls}>N niveles ≈ continuo</text>
        </g>
      )}
      {type === 'blackbody' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="34" y="20" fontSize="10" fontStyle="italic" className={textCls}>ρ(ω)</text>
          <line x1="34" y1="28" x2="34" y2="118" strokeWidth="1.6" className={axis} />
          <line x1="26" y1="118" x2="306" y2="118" strokeWidth="1.6" className={axis} />
          <text x="312" y="122" fontSize="10" fontStyle="italic" className={textCls}>ω</text>
          <path d="M 44 118 C 70 116 96 100 118 76 C 132 60 140 44 152 40 C 164 36 174 46 186 62 C 202 84 224 106 252 114 C 272 119 292 118.5 300 118.3" strokeWidth="2.8" className={curve} />
          <line x1="152" y1="118" x2="152" y2="36" strokeWidth="1.6" strokeDasharray="6 4" className={axis} />
          <text x="146" y="30" fontSize="9.5" textAnchor="end" className={roseText}>máx. (Wien)</text>
          <text x="76" y="140" fontSize="9.5" textAnchor="middle" className={textCls}>Rayleigh–Jeans ∝ ω²T</text>
          <text x="252" y="104" fontSize="9.5" textAnchor="middle" className={textCls}>cola de Wien</text>
          <text x="160" y="54" fontSize="9.5" textAnchor="middle" className={roseText}>ħω³/π²c³ · 1/(e^ħω/kT − 1)</text>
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
// LISTA — los temas del capítulo 5 (§5.1–§5.4)
// ─────────────────────────────────────────────────────────────────────────────

export function Ch5TopicsList() {
  const { setView } = useUI()
  const { progress, masteredCount } = useCh5Progress()

  const topics = useMemo(() => [...CH5_TOPICS].sort((a, b) => a.order - b.order), [])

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
          <Users className="h-6 w-6 text-rose-600 dark:text-rose-400" /> Capítulo 5 · Griffiths
        </h1>
        <p className="text-sm font-semibold text-muted-foreground">Partículas idénticas (§5.1–§5.4)</p>
        <p className="text-muted-foreground">
          Los <strong>siete temas del capítulo</strong> — la cadena completa de la <strong>pregunta 3 del examen · distinguibles, bosones,
          fermiones</strong>: dos partículas y centro de masa → operador de intercambio y Pauli → pozo a dos partículas →
          espín⊗espacio y el helio → mar de Fermi → bandas de Bloch → distribuciones y cuerpo negro. Cada ficha trae
          la <strong>derivación guiada paso a paso</strong>, la escalera completa de <strong>pistas graduadas</strong> con su
          aplicación, los <strong>resultados clave</strong>, las <strong>preguntas típicas de examen</strong>, los errores que
          cuestan puntos y los <strong>prerrequisitos</strong> (propios y del capítulo 4).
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
                  className="stroke-rose-500 transition-all duration-500"
                  strokeDasharray={2 * Math.PI * 19}
                  strokeDashoffset={2 * Math.PI * 19 * (1 - (total > 0 ? masteredCount / total : 0))}
                />
              </svg>
              <span className="font-mono text-xs font-bold text-rose-700 dark:text-rose-300">{pct}%</span>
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
          <div title="Pasos de derivación guiada revelados en total" className="flex items-center gap-2.5 rounded-lg bg-violet-50/60 px-3 py-2 transition-colors hover:bg-violet-100/70 dark:bg-violet-950/20 dark:hover:bg-violet-950/40">
            <Footprints className="h-4 w-4 shrink-0 text-violet-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-violet-700 dark:text-violet-300">{totalDerivSteps}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">pasos de derivación</div>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de temas */}
      {total === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-10 text-center">
          <Users className="mx-auto h-8 w-8 text-muted-foreground/50" aria-hidden />
          <div className="mt-3 text-sm font-semibold">Los temas están en preparación</div>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Los siete temas del capítulo 5 (§5.1–§5.4) se están redactando en este momento. Vuelve a cargar en unos minutos.
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {topics.map(t => {
            const e = progress[t.id]
            return (
              <Ch5TopicCard
                key={t.id}
                t={t}
                mastered={!!e?.mastered}
                hintsUsed={e?.hintsUsed ?? 0}
                hintsTotal={t.hints.length}
                derivUsed={Math.min(e?.derivationSteps ?? 0, t.derivation.steps.length)}
                derivTotal={t.derivation.steps.length}
                onOpen={() => setView({ name: 'ch5-topic', topicId: t.id })}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

function Ch5TopicCard({ t, onOpen, mastered, hintsUsed, hintsTotal, derivUsed, derivTotal }: {
  t: Ch5Topic
  onOpen: () => void
  mastered: boolean
  hintsUsed: number
  hintsTotal: number
  derivUsed: number
  derivTotal: number
}) {
  return (
    <Card className={cn('cursor-pointer transition-colors hover:border-rose-400',
      mastered && 'border-emerald-300/70 bg-emerald-50/30 dark:border-emerald-800/70 dark:bg-emerald-950/20')}>
      <button
        type="button"
        className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xl"
        onClick={onOpen}
        aria-label={`Abrir el tema ${t.title}, sección ${t.sectionId}`}
      >
        <CardContent className="flex items-start gap-3.5 p-4">
          <div
            className="w-[104px] shrink-0 rounded-lg border border-rose-200/60 bg-gradient-to-br from-rose-50/70 to-rose-100/40 p-1.5 dark:border-rose-800/50 dark:from-rose-950/30 dark:to-rose-900/10"
            aria-hidden
          >
            <Ch5FigureGraph type={t.figure} />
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

/** Un prerrequisito resuelto: tema del capítulo 5 o del capítulo 4. */
interface Ch5PrereqInfo {
  id: string
  sectionId: string
  title: string
  origin: 'ch5' | 'ch4'
}

export function Ch5TopicDetail({ topicId }: { topicId: string }) {
  const { setView } = useUI()
  const t = getCh5Topic(topicId)
  const { progress, setHintsUsed, toggleMastered } = useCh5Progress()
  const mastered = t ? !!progress[t.id]?.mastered : false
  // Destello temporal de la pista a la que lleva el enlace de una pregunta de examen.
  const [flashHint, setFlashHint] = useState<number | null>(null)

  // Registrar la visita para «Visto recientemente» (panel de inicio).
  useEffect(() => {
    if (t) recordView({ type: 'ch5-topic', id: t.id, title: t.title, sectionId: t.sectionId })
  }, [topicId])

  if (!t) {
    return (
      <div className="rounded-lg border border-border bg-muted/30 p-8 text-center">
        <div className="text-lg font-semibold">Tema no encontrado</div>
        <p className="mt-1 text-sm text-muted-foreground">El tema solicitado no existe en el registro del capítulo 5.</p>
      </div>
    )
  }

  // Anterior / siguiente dentro del orden del capítulo (§5.1 → §5.4).
  const sorted = [...CH5_TOPICS].sort((a, b) => a.order - b.order)
  const idx = sorted.findIndex(x => x.id === t.id)
  const prev = idx > 0 ? sorted[idx - 1] : null
  const next = idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null

  // Prerrequisitos: temas del capítulo 5 (ch5-xx) o del capítulo 4 (ch4-xx).
  const prereqs: Ch5PrereqInfo[] = (t.prerequisites ?? [])
    .map(id => {
      if (id.startsWith('ch5-')) {
        const p = getCh5Topic(id)
        return p ? { id: p.id, sectionId: p.sectionId, title: p.title, origin: 'ch5' as const } : null
      }
      const p = getCh4Topic(id)
      return p ? { id: p.id, sectionId: p.sectionId, title: p.title, origin: 'ch4' as const } : null
    })
    .filter((x): x is Ch5PrereqInfo => !!x)

  // Lleva a la pista que ataca una pregunta de examen: la revela si aún está
  // bloqueada, hace scroll suave y la destaca un instante.
  const goToHint = (hintIndex: number) => {
    const revealed = progress[t.id]?.hintsUsed ?? 0
    if (revealed <= hintIndex) setHintsUsed(t.id, hintIndex + 1)
    setFlashHint(hintIndex)
    window.setTimeout(() => {
      document.getElementById(`ch5-pista-${hintIndex}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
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
            onClick={() => setView({ name: 'ch5-topics' })}
            className="mt-1 rounded-md border border-border p-1.5 text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
            title="Volver a la lista de temas"
            aria-label="Volver a la lista de temas del capítulo 5"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="font-mono text-base font-bold text-rose-700 dark:text-rose-300">§{t.sectionId}</span>
              <span>·</span>
              <span>{CH5_SECTION_LABELS[t.sectionId] ?? 'Capítulo 5'}</span>
              <span>·</span>
              <span>tema del capítulo 5</span>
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
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-rose-300/70 bg-rose-50/30 px-3 py-2 text-xs dark:border-rose-800/60 dark:bg-rose-950/20">
          <span className="inline-flex items-center gap-1.5 font-semibold text-rose-800 dark:text-rose-200">
            <Link2 className="h-3.5 w-3.5" aria-hidden /> Antes te conviene:
          </span>
          {prereqs.map(p => (
            <button
              key={p.id}
              type="button"
              onClick={() => setView(p.origin === 'ch5'
                ? { name: 'ch5-topic', topicId: p.id }
                : { name: 'ch4-topic', topicId: p.id })}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-300/60 bg-background px-2.5 py-1 font-medium text-foreground transition-colors hover:border-rose-400 hover:bg-rose-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50 dark:border-rose-800/60 dark:hover:bg-rose-950/40"
              title={p.origin === 'ch4'
                ? `Abrir el tema del capítulo 4: ${p.title}`
                : `Abrir el tema prerrequisito: ${p.title}`}
            >
              <span className="font-mono text-[10px] text-rose-700 dark:text-rose-300">{p.origin === 'ch4' ? 'C4 ·' : ''}§{p.sectionId}</span>
              <span>{p.title}</span>
            </button>
          ))}
        </div>
      )}

      {/* Idea física */}
      <Card className="border-rose-300/60 bg-gradient-to-br from-rose-50/50 to-rose-100/30 dark:border-rose-800/60 dark:from-rose-950/20 dark:to-rose-900/10">
        <CardContent className="space-y-4 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-rose-200/60 pb-3 dark:border-rose-800/50">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">
              <Lightbulb className="h-4 w-4" aria-hidden /> Idea física
            </div>
            <span className="text-[10px] text-muted-foreground">por qué importa y cuándo cae en examen</span>
          </div>
          <BookMarkdown text={t.vignette} />
          <div className="flex justify-center rounded-xl border border-rose-200/50 bg-background/70 p-3 dark:border-rose-800/40 sm:p-4">
            <Ch5FigureGraph type={t.figure} large className="max-w-md" />
          </div>
        </CardContent>
      </Card>

      {/* El montaje */}
      <Card>
        <CardContent className="space-y-3 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">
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
      <Ch5DerivationSection t={t} />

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
              <div className="text-[10px] font-bold uppercase tracking-wide text-rose-700 dark:text-rose-300">{kr.label}</div>
              <div className="mt-1.5 overflow-x-auto py-0.5 text-center">
                <BlockMath math={kr.latex} />
              </div>
              {kr.note && <div className="mt-1.5 border-t border-border/50 pt-1.5 text-[11.5px] leading-5 text-muted-foreground">{kr.note}</div>}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pistas graduadas */}
      <Ch5HintsSection t={t} flash={flashHint} />

      {/* Preguntas típicas de examen */}
      <Ch5ExamQuestionsSection t={t} onGoToHint={goToHint} />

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
      <div className="flex items-start gap-2.5 rounded-lg border border-rose-300/60 bg-rose-50/60 p-4 text-[13px] leading-6 text-muted-foreground dark:border-rose-800 dark:bg-rose-950/30">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden />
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
            onClick={() => setView({ name: 'ch5-topic', topicId: prev.id })}
            className="group flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border p-3 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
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
            onClick={() => setView({ name: 'ch5-topic', topicId: next.id })}
            className="group flex min-w-0 flex-1 items-center justify-end gap-2 rounded-lg border border-border p-3 text-right transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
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

function Ch5DerivationSection({ t }: { t: Ch5Topic }) {
  const { progress, setDerivationSteps } = useCh5Progress()
  const total = t.derivation.steps.length
  const shown = Math.min(progress[t.id]?.derivationSteps ?? 0, total)
  const done = shown >= total

  const showStep = (n: number) => setDerivationSteps(t.id, Math.min(n, total))

  return (
    <div className="overflow-hidden rounded-xl border border-rose-300/60 bg-gradient-to-b from-rose-50/30 to-transparent dark:border-rose-800/70 dark:from-rose-950/20">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200/60 px-4 py-3 dark:border-rose-800/60">
        <div className="flex items-center gap-2 text-sm font-semibold text-rose-800 dark:text-rose-200">
          <Footprints className="h-4 w-4" aria-hidden /> Derivación guiada
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="font-mono" aria-live="polite">{shown}/{total}</span>
          {shown > 0 && (
            <button
              type="button"
              onClick={() => setDerivationSteps(t.id, 0)}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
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
          className="h-full bg-rose-400 transition-all duration-300"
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
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 font-mono text-[10px] font-bold tabular-nums text-rose-700 dark:bg-rose-900/50 dark:text-rose-300">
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
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/70 bg-rose-50/60 px-3 py-1.5 text-[11px] font-semibold text-rose-800 transition-all hover:border-rose-500 hover:bg-rose-100/70 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-200 dark:hover:bg-rose-950/50"
              aria-label={`Revelar el paso ${Math.min(shown + 1, total)} de ${total} de la derivación`}
            >
              Siguiente paso ({Math.min(shown + 1, total)}/{total})
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => showStep(total)}
              className="text-[10.5px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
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

const C5_HINT_STYLES: Record<PotentialHintKind, {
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

function Ch5HintsSection({ t, flash }: { t: Ch5Topic; flash: number | null }) {
  const { progress, setHintsUsed } = useCh5Progress()
  const revealed = progress[t.id]?.hintsUsed ?? 0
  const total = t.hints.length
  const allRevealed = revealed >= total

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-rose-300/60 bg-gradient-to-b from-rose-50/30 to-transparent dark:border-rose-800/70 dark:from-rose-950/20">
        {/* Cabecera */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200/60 px-4 py-3 dark:border-rose-800/60">
          <div className="flex items-center gap-2 text-sm font-semibold text-rose-800 dark:text-rose-200">
            <Lightbulb className="h-4 w-4" aria-hidden /> Pistas graduadas
          </div>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <span className="font-mono" aria-live="polite">{revealed}/{total}</span>
            {revealed > 0 && (
              <button
                type="button"
                onClick={() => setHintsUsed(t.id, 0)}
                className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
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
            const meta = C5_HINT_STYLES[h.kind]
            const Icon = meta.icon
            if (i < revealed) {
              return (
                <motion.div
                  key={h.id}
                  id={`ch5-pista-${i}`}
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
                    <Ch5HintApplication topicId={t.id} hintIndex={i} app={h.application} meta={meta} />
                  )}
                </motion.div>
              )
            }
            if (i === revealed) {
              // El siguiente peldaño: botón de revelado explícito.
              return (
                <button
                  key={h.id}
                  id={`ch5-pista-${i}`}
                  type="button"
                  onClick={() => setHintsUsed(t.id, i + 1)}
                  className="group flex w-full items-center gap-3 rounded-lg border border-dashed border-rose-400/70 bg-rose-50/30 p-3 text-left transition-colors hover:border-rose-500 hover:bg-rose-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50 dark:border-rose-800/60 dark:bg-rose-950/20 dark:hover:bg-rose-950/40"
                  aria-label={`Mostrar pista ${i + 1} de ${total}: ${meta.short}`}
                >
                  <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full', meta.chip)}>
                    <Icon className={cn('h-4 w-4', meta.iconColor)} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-rose-900 dark:text-rose-100">
                      Mostrar pista {i + 1} · {meta.short}
                    </span>
                    <span className="block text-[11px] leading-4 text-muted-foreground">
                      {POTENTIAL_KIND_META[h.kind].description}
                    </span>
                  </span>
                  <Lightbulb className="h-4 w-4 shrink-0 text-rose-500 transition-transform group-hover:scale-110" aria-hidden />
                </button>
              )
            }
            // Peldaños futuros: bloqueados.
            return (
              <div
                key={h.id}
                id={`ch5-pista-${i}`}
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

function Ch5HintApplication({ topicId, hintIndex, app, meta }: {
  topicId: string
  hintIndex: number
  app: NonNullable<PotentialHint['application']>
  meta: (typeof C5_HINT_STYLES)[PotentialHintKind]
}) {
  const { progress, setAppSteps } = useCh5Progress()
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
        className="group inline-flex items-center gap-1.5 rounded-full border border-dashed border-border bg-muted/30 px-3 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/60 hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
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
            className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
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
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/70 bg-rose-50/60 px-3 py-1.5 text-[11px] font-semibold text-rose-800 transition-all hover:border-rose-500 hover:bg-rose-100/70 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-200 dark:hover:bg-rose-950/50"
              aria-label={`Revelar el paso ${Math.min(shown + 1, total)} de ${total}`}
            >
              Siguiente paso ({Math.min(shown + 1, total)}/{total})
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => showStep(total)}
              className="text-[10.5px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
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

function Ch5ExamQuestionsSection({ t, onGoToHint }: { t: Ch5Topic; onGoToHint: (hintIndex: number) => void }) {
  const { progress, toggleQuestion } = useCh5Progress()
  const doneSet = new Set(progress[t.id]?.questionsDone ?? [])
  const done = t.examQuestions.filter(q => doneSet.has(q.id)).length

  return (
    <Card>
      <CardContent className="space-y-2.5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">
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
                    : 'border-border bg-card hover:border-rose-300/60')}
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
                    className="mt-0.5 shrink-0 whitespace-nowrap rounded-full border border-dashed border-border px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors hover:border-rose-400 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50 dark:hover:text-rose-300"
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

function Ch2ConnectionsSection({ t }: { t: Ch5Topic }) {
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
