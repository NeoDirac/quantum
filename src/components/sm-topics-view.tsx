'use client'

// ════════════════════════════════════════════════════════════════════════════
// «APUNTES DEL CURSO» — Física Estadística · Prof. Eduardo Ludeña
// ════════════════════════════════════════════════════════════════════════════
// Las notas de clase del profesor, una tarjeta por NOTA (numeración y títulos
// originales conservados SIEMPRE: Nota 13, 13p, 13pp, 18p…), agrupadas por
// lotes de recepción. Lista de tarjetas con figura SVG + ficha completa
// (viñeta, montaje, derivación guiada paso a paso, resultados clave, escalera
// de pistas graduadas con aplicación paso a paso, preguntas típicas de
// examen, errores comunes, prerrequisitos y pie de procedencia del análisis).
// Reutiliza el sistema visual de ch5-topics-view (BookMarkdown, stepper de
// derivación, escalera de pistas, checklist de examen) y la persistencia de
// sm-progress (localStorage). Acento visual: ámbar. Todo el contenido físico
// proviene de los campos del SmTopic — aquí solo se construye la interfaz.
// ════════════════════════════════════════════════════════════════════════════

import { useEffect, useMemo, useState } from 'react'
import { useUI } from '@/lib/store'
import { POTENTIAL_KIND_META } from '@/data/book-potentials'
import type { PotentialHint, PotentialHintKind } from '@/data/book-potentials'
import {
  SM_TOPICS, getSmTopic, SM_LOTE_LABELS, totalSmAppSteps,
} from '@/data/sm-topics'
import type { SmTopic, SmFigure } from '@/data/sm-topics'
import { useSmProgress } from '@/lib/sm-progress'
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
  NotebookPen, ArrowLeft, ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  Star, CheckCircle2, Lock, Lightbulb, RotateCcw, PlayCircle, BadgeCheck,
  Compass, PenLine, Wrench, Eye, Footprints, Activity, XCircle,
  GraduationCap, Award, Info, Link2, BookMarked, Layers, Sparkles,
} from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// Figuras SVG de cada nota (SmFigure).
// Versión pequeña (tarjetas de la lista) y grande (detalle, con ejes y labels).
// ─────────────────────────────────────────────────────────────────────────────

const SM_FIG_ARIA: Record<SmFigure, string> = {
  'phase-space': 'Figura: la elipse de energía del oscilador en el plano de fase (q, p), con un punto del sistema recorriéndola',
  'sphere': 'Figura: la N-esfera de momentos con su casquete entre E y E más delta E resaltado en ámbar',
  'gamma': 'Figura: la función Gamma, curva que decae suavemente con puntos marcados en los enteros',
  'counting': 'Figura: rejilla de celdas del espacio de fases con algunas ocupadas, el conteo de microestados',
  'gaussian': 'Figura: la campana gaussiana simétrica con las líneas de una desviación estándar a cada lado',
  'entropy': 'Figura: bloques apilados en escalera creciente con una flecha hacia arriba, el puente S = k ln Ω',
  'ensemble': 'Figura: nube de puntos dentro de una elipse punteada, las copias del sistema que forman el ensemble',
  'bath': 'Figura: caja pequeña del sistema en contacto con un bloque grande, el reservorio a temperatura fija',
  'statistics': 'Figura: tabla de tres filas con las estadísticas MB, BE y FD',
  'boltzmann': 'Figura: exponencial decreciente, el factor de Boltzmann e elevado a menos beta E',
  'partition': 'Figura: la función de partición Z escrita como un sumatorio sobre los estados',
  'crystal': 'Figura: red cristalina de puntos unidos por enlaces, los osciladores del sólido de Einstein',
  'photon': 'Figura: campana asimétrica del espectro del cuerpo negro con su máximo marcado',
  'fermi': 'Figura: escalón de ocupación de Fermi con dos flechas de espín opuesto bajo la energía de Fermi',
}

function SmFigureGraph({ type, large = false, className }: {
  type: SmFigure
  large?: boolean
  className?: string
}) {
  const curve = 'stroke-amber-600 dark:stroke-amber-400'
  const axis = 'stroke-muted-foreground/40'
  const textCls = 'fill-muted-foreground'
  const amberText = 'fill-amber-700 dark:fill-amber-300'
  const amberFill = 'fill-amber-600 dark:fill-amber-400'

  if (!large) {
    return (
      <svg viewBox="0 0 112 56" className={cn('h-auto w-full select-none', className)} role="img" aria-label={SM_FIG_ARIA[type]}>
        {type === 'phase-space' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="44" x2="102" y2="44" strokeWidth="1.4" className={axis} />
            <line x1="30" y1="8" x2="30" y2="50" strokeWidth="1.4" className={axis} />
            <ellipse cx="30" cy="44" rx="27" ry="12" strokeWidth="2.4" className={curve} />
            <line x1="30" y1="44" x2="49" y2="35.5" strokeWidth="1.2" strokeDasharray="4 3" className={axis} />
            <circle cx="49" cy="35.5" r="2.2" className={amberFill} stroke="none" />
          </g>
        )}
        {type === 'sphere' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="56" cy="30" r="20" strokeWidth="2.2" className={curve} />
            <line x1="56" y1="10" x2="56" y2="50" strokeWidth="1.2" strokeDasharray="4 3" className={axis} />
            <path d="M 44 14 A 20 20 0 0 1 68 14 Z" className="fill-amber-400/30" stroke="none" />
            <line x1="44" y1="14" x2="68" y2="14" strokeWidth="1.6" className={curve} />
          </g>
        )}
        {type === 'gamma' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 16 34 C 18 20 22 13 27 15 C 38 24 50 34 64 40 C 76 45 88 47 100 48" strokeWidth="2.4" className={curve} />
            <circle cx="30" cy="19" r="2" className={amberFill} stroke="none" />
            <circle cx="44" cy="28" r="2" className={amberFill} stroke="none" />
            <circle cx="58" cy="35" r="2" className={amberFill} stroke="none" />
            <circle cx="72" cy="40" r="2" className={amberFill} stroke="none" />
            <circle cx="86" cy="44" r="2" className={amberFill} stroke="none" />
          </g>
        )}
        {type === 'counting' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {([[22, 13, true], [39, 13, false], [56, 13, false], [73, 13, true],
              [22, 30, false], [39, 30, true], [56, 30, false], [73, 30, false]] as [number, number, boolean][])
              .map(([x, y, filled]) => (
                <rect
                  key={`${x}-${y}`}
                  x={x} y={y} width="14" height="14" rx="1.5" strokeWidth="1.6"
                  className={filled ? cn(curve, 'fill-amber-500/40') : axis}
                />
              ))}
          </g>
        )}
        {type === 'gaussian' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="48" x2="102" y2="48" strokeWidth="1.4" className={axis} />
            <path d="M 16 48 C 28 48 38 44 44 30 C 48 20 52 12 56 12 C 60 12 64 20 68 30 C 74 44 84 48 98 48" strokeWidth="2.4" className={curve} />
          </g>
        )}
        {type === 'entropy' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {([[22, 1], [36, 2], [50, 3], [64, 4]] as [number, number][])
              .flatMap(([bx, n]) => Array.from({ length: n }, (_, k) => (
                <rect key={`${bx}-${k}`} x={bx} y={41 - k * 9} width="12" height="7" rx="1" strokeWidth="1.6" className={curve} />
              )))}
            <circle cx="70" cy="10" r="2" className={amberFill} stroke="none" />
          </g>
        )}
        {type === 'ensemble' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="58" cy="28" rx="42" ry="18" strokeWidth="1.2" strokeDasharray="4 3" className={axis} />
            {([[40, 22], [52, 16], [66, 13], [80, 19], [92, 26], [36, 33], [50, 30],
              [64, 28], [78, 32], [88, 38], [58, 41], [70, 41]] as [number, number][])
              .map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" className={amberFill} stroke="none" />
              ))}
          </g>
        )}
        {type === 'bath' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="52" y="10" width="42" height="40" rx="2" strokeWidth="2" className={curve} />
            <rect x="26" y="20" width="18" height="20" rx="2" strokeWidth="2" className={cn(curve, 'fill-amber-500/30')} />
            <path d="M 45 24 L 51 24 M 48.5 21.5 L 51.5 24 L 48.5 26.5" strokeWidth="1.6" className={curve} />
            <path d="M 51 36 L 45 36 M 47.5 33.5 L 44.5 36 L 47.5 38.5" strokeWidth="1.6" className={curve} />
          </g>
        )}
        {type === 'statistics' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="18" y="8" width="76" height="40" rx="2" strokeWidth="2.2" className={curve} />
            <line x1="18" y1="21" x2="94" y2="21" strokeWidth="1.4" className={axis} />
            <line x1="18" y1="34" x2="94" y2="34" strokeWidth="1.4" className={axis} />
            <circle cx="26" cy="14.5" r="2.2" className={amberFill} stroke="none" />
            <circle cx="26" cy="27.5" r="2.2" className={amberFill} stroke="none" />
            <circle cx="26" cy="40.5" r="2.2" className={amberFill} stroke="none" />
          </g>
        )}
        {type === 'boltzmann' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="10" x2="12" y2="48" strokeWidth="1.4" className={axis} />
            <line x1="12" y1="48" x2="102" y2="48" strokeWidth="1.4" className={axis} />
            <path d="M 20 12 C 26 16 34 26 44 34 C 56 43 74 46 98 47" strokeWidth="2.4" className={curve} />
          </g>
        )}
        {type === 'partition' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 22 12 H 44 L 22 44 H 44" strokeWidth="2.4" className={curve} />
            <path d="M 74 12 L 54 12 L 68 28 L 54 44 L 74 44" strokeWidth="2.4" className={curve} />
            <circle cx="80" cy="44" r="1.8" className={amberFill} stroke="none" />
          </g>
        )}
        {type === 'crystal' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {[32, 56, 80].flatMap(x => [16, 30, 44].map(y => (
              <circle key={`d-${x}-${y}`} cx={x} cy={y} r="2" className={amberFill} stroke="none" />
            )))}
            {[32, 56].flatMap(x => [16, 30, 44].map(y => (
              <line key={`h-${x}-${y}`} x1={x} y1={y} x2={x + 24} y2={y} strokeWidth="1.2" className={axis} />
            )))}
            {[32, 56, 80].flatMap(x => [16, 30].map(y => (
              <line key={`v-${x}-${y}`} x1={x} y1={y} x2={x} y2={y + 14} strokeWidth="1.2" className={axis} />
            )))}
          </g>
        )}
        {type === 'photon' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="48" x2="102" y2="48" strokeWidth="1.4" className={axis} />
            <path d="M 16 48 C 22 48 26 46 30 40 C 34 32 38 20 46 14 C 51 10.5 55 16 61 26 C 70 40 84 46 100 47" strokeWidth="2.4" className={curve} />
            <line x1="46" y1="48" x2="46" y2="13" strokeWidth="1.2" strokeDasharray="4 3" className={axis} />
          </g>
        )}
        {type === 'fermi' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="10" x2="12" y2="48" strokeWidth="1.4" className={axis} />
            <path d="M 16 14 L 58 14 L 58 42 L 100 42" strokeWidth="2.4" className={curve} />
            <line x1="58" y1="10" x2="58" y2="48" strokeWidth="1.2" strokeDasharray="4 3" className={axis} />
            <path d="M 28 36 L 28 20 M 24.5 24 L 28 19.5 L 31.5 24" strokeWidth="1.8" className={curve} />
            <path d="M 40 20 L 40 36 M 36.5 32 L 40 36.5 L 43.5 32" strokeWidth="1.8" className={curve} />
          </g>
        )}
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 320 150" className={cn('h-auto w-full select-none', className)} role="img" aria-label={SM_FIG_ARIA[type]}>
      {type === 'phase-space' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <line x1="14" y1="100" x2="306" y2="100" strokeWidth="1.6" className={axis} />
          <line x1="84" y1="16" x2="84" y2="134" strokeWidth="1.6" className={axis} />
          <ellipse cx="84" cy="100" rx="88" ry="46" strokeWidth="2.6" className={curve} />
          <line x1="84" y1="100" x2="146" y2="67" strokeWidth="1.6" strokeDasharray="6 4" className={axis} />
          <circle cx="146" cy="67" r="4" className={amberFill} stroke="none" />
          <text x="312" y="104" fontSize="10" fontStyle="italic" className={textCls}>q</text>
          <text x="76" y="20" fontSize="10" fontStyle="italic" className={textCls}>p</text>
          <text x="160" y="52" fontSize="10" fontStyle="italic" className={amberText}>E = const. → órbita cerrada</text>
          <text x="196" y="134" fontSize="9.5" className={textCls}>área encerrada: acción J = ∮ p dq</text>
        </g>
      )}
      {type === 'sphere' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="150" cy="80" r="58" strokeWidth="2.6" className={curve} />
          <line x1="150" y1="22" x2="150" y2="138" strokeWidth="1.4" strokeDasharray="6 4" className={axis} />
          <path d="M 101.6 48 A 58 58 0 0 1 198.4 48 Z" className="fill-amber-400/25" stroke="none" />
          <line x1="101.6" y1="48" x2="198.4" y2="48" strokeWidth="2" className={curve} />
          <text x="150" y="38" fontSize="9.5" textAnchor="middle" className={amberText}>casquete E → E + ΔE</text>
          <text x="44" y="96" fontSize="9.5" className={textCls}>esfera de √(2mE)</text>
          <text x="150" y="146" fontSize="9.5" textAnchor="middle" className={textCls}>Ω(E) crece con el volumen de la capa esférica</text>
        </g>
      )}
      {type === 'gamma' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="46" y="20" fontSize="10" fontStyle="italic" className={textCls}>Γ(x)</text>
          <line x1="44" y1="118" x2="306" y2="118" strokeWidth="1.6" className={axis} />
          <line x1="44" y1="18" x2="44" y2="118" strokeWidth="1.6" className={axis} />
          <text x="312" y="122" fontSize="10" fontStyle="italic" className={textCls}>x</text>
          <path d="M 48 46 C 50 30 58 27 66 36 C 84 60 118 90 168 104 C 212 115 262 117 300 117.6" strokeWidth="2.6" className={curve} />
          {([[70, 40], [100, 62], [130, 84], [160, 99], [190, 108], [220, 113]] as [number, number][])
            .map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="2.6" className={amberFill} stroke="none" />
            ))}
          <text x="70" y="131" fontSize="9" textAnchor="middle" fontStyle="italic" className={textCls}>1</text>
          <text x="100" y="131" fontSize="9" textAnchor="middle" fontStyle="italic" className={textCls}>2</text>
          <text x="130" y="131" fontSize="9" textAnchor="middle" fontStyle="italic" className={textCls}>3</text>
          <text x="160" y="131" fontSize="9" textAnchor="middle" fontStyle="italic" className={textCls}>4</text>
          <text x="190" y="131" fontSize="9" textAnchor="middle" fontStyle="italic" className={textCls}>5</text>
          <text x="220" y="131" fontSize="9" textAnchor="middle" fontStyle="italic" className={textCls}>6</text>
          <text x="170" y="144" fontSize="10" textAnchor="middle" className={amberText}>Γ(n+1) = n! · Γ(½) = √π</text>
        </g>
      )}
      {type === 'counting' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="58" y="22" fontSize="9.5" className={textCls}>rejilla de celdas: repartos de energía</text>
          {(() => {
            const filled = new Set([0, 4, 8, 10, 13])
            return [0, 1, 2, 3, 4].flatMap(c => [0, 1, 2].map(r => (
              <rect
                key={`${c}-${r}`}
                x={58 + c * 36} y={30 + r * 30} width="32" height="26" rx="2" strokeWidth="1.8"
                className={filled.has(c * 3 + r) ? cn(curve, 'fill-amber-500/30') : axis}
              />
            )))
          })()}
          <text x="146" y="134" fontSize="9.5" textAnchor="middle" className={amberText}>Ω = número de repartos compatibles con (N, V, E)</text>
        </g>
      )}
      {type === 'gaussian' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="46" y="20" fontSize="10" fontStyle="italic" className={textCls}>G(x)</text>
          <line x1="44" y1="118" x2="306" y2="118" strokeWidth="1.6" className={axis} />
          <line x1="44" y1="20" x2="44" y2="118" strokeWidth="1.6" className={axis} />
          <text x="312" y="122" fontSize="10" fontStyle="italic" className={textCls}>x</text>
          <path d="M 56 118 C 104 118 138 112 156 82 C 166 62 172 36 180 36 C 188 36 194 62 204 82 C 222 112 256 118 300 118" strokeWidth="2.6" className={curve} />
          <line x1="158" y1="118" x2="158" y2="84" strokeWidth="1.4" strokeDasharray="5 4" className={axis} />
          <line x1="202" y1="118" x2="202" y2="84" strokeWidth="1.4" strokeDasharray="5 4" className={axis} />
          <text x="158" y="131" fontSize="9" textAnchor="middle" fontStyle="italic" className={textCls}>−σ</text>
          <text x="202" y="131" fontSize="9" textAnchor="middle" fontStyle="italic" className={textCls}>+σ</text>
          <text x="170" y="142" fontSize="9.5" textAnchor="middle" className={amberText}>I² = π — el truco del producto de integrales</text>
        </g>
      )}
      {type === 'entropy' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {([[52, 1], [92, 2], [132, 3], [172, 4], [212, 5]] as [number, number][])
            .flatMap(([bx, n]) => Array.from({ length: n }, (_, k) => (
              <rect
                key={`${bx}-${k}`}
                x={bx} y={102 - k * 18} width="34" height="15" rx="2" strokeWidth="1.8"
                className={k === n - 1 ? cn(curve, 'fill-amber-500/30') : curve}
              />
            )))}
          <line x1="252" y1="108" x2="252" y2="40" strokeWidth="2.4" className={curve} />
          <path d="M 246 46 L 252 38 L 258 46" strokeWidth="2.4" className={curve} />
          <text x="262" y="56" fontSize="11" fontStyle="italic" className={amberText}>S = k ln Ω</text>
          <text x="146" y="130" fontSize="9.5" textAnchor="middle" className={textCls}>más microestados accesibles Ω → más entropía S</text>
        </g>
      )}
      {type === 'ensemble' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="160" cy="74" rx="120" ry="40" strokeWidth="1.4" strokeDasharray="6 4" className={axis} />
          {([[60, 60], [84, 48], [110, 42], [140, 38], [170, 40], [200, 46], [224, 58], [248, 66],
            [70, 84], [96, 76], [124, 70], [152, 66], [184, 72], [212, 80], [240, 88],
            [110, 96], [140, 92], [172, 98]] as [number, number][])
            .map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" className={amberFill} stroke="none" />
            ))}
          <text x="160" y="22" fontSize="9.5" textAnchor="middle" className={amberText}>cada punto: una copia idéntica del sistema</text>
          <text x="160" y="136" fontSize="9.5" textAnchor="middle" className={textCls}>el promedio del ensemble ≈ el promedio en el tiempo</text>
        </g>
      )}
      {type === 'bath' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="136" y="24" width="140" height="104" rx="6" strokeWidth="2.4" className={curve} />
          <rect x="44" y="54" width="72" height="44" rx="4" strokeWidth="2.4" className={cn(curve, 'fill-amber-400/25')} />
          <text x="80" y="72" fontSize="10" textAnchor="middle" className={amberText}>sistema</text>
          <text x="80" y="86" fontSize="9" textAnchor="middle" fontStyle="italic" className={textCls}>N, V</text>
          <text x="206" y="68" fontSize="11" textAnchor="middle" className={textCls}>reservorio</text>
          <text x="206" y="84" fontSize="10" textAnchor="middle" fontStyle="italic" className={textCls}>T fija</text>
          <path d="M 118 62 L 134 62 M 128 58 L 135 62 L 128 66" strokeWidth="2.2" className={curve} />
          <path d="M 134 90 L 118 90 M 124 86 L 117 90 L 124 94" strokeWidth="2.2" className={curve} />
          <text x="190" y="140" fontSize="9.5" textAnchor="middle" className={amberText}>ensemble canónico: el sistema ≪ el reservorio</text>
        </g>
      )}
      {type === 'statistics' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="46" y="26" width="228" height="90" rx="4" strokeWidth="2.4" className={curve} />
          <line x1="46" y1="56" x2="274" y2="56" strokeWidth="1.5" className={axis} />
          <line x1="46" y1="86" x2="274" y2="86" strokeWidth="1.5" className={axis} />
          <line x1="112" y1="26" x2="112" y2="116" strokeWidth="1.5" className={axis} />
          <text x="79" y="46" fontSize="11" textAnchor="middle" fontStyle="italic" className={amberText}>MB</text>
          <text x="79" y="76" fontSize="11" textAnchor="middle" fontStyle="italic" className={amberText}>BE</text>
          <text x="79" y="106" fontSize="11" textAnchor="middle" fontStyle="italic" className={amberText}>FD</text>
          <text x="193" y="45" fontSize="9" textAnchor="middle" className={textCls}>partículas distinguibles</text>
          <text x="193" y="75" fontSize="9" textAnchor="middle" className={textCls}>bosones: cualquier ocupación</text>
          <text x="193" y="105" fontSize="9" textAnchor="middle" className={textCls}>fermiones: 0 o 1 (Pauli)</text>
          <text x="160" y="134" fontSize="9.5" textAnchor="middle" className={textCls}>las tres estadísticas y sus pesos de conteo</text>
        </g>
      )}
      {type === 'boltzmann' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="52" y="22" fontSize="10" fontStyle="italic" className={textCls}>P(E)</text>
          <line x1="48" y1="118" x2="306" y2="118" strokeWidth="1.6" className={axis} />
          <line x1="48" y1="20" x2="48" y2="118" strokeWidth="1.6" className={axis} />
          <text x="312" y="122" fontSize="10" fontStyle="italic" className={textCls}>E</text>
          <path d="M 58 34 C 72 40 88 58 108 76 C 136 98 180 110 232 114 C 260 116 288 116.5 302 117" strokeWidth="2.6" className={curve} />
          <text x="132" y="52" fontSize="10.5" fontStyle="italic" className={amberText}>{'P(E) ∝ e^(−βE)'}</text>
          <text x="170" y="138" fontSize="9.5" textAnchor="middle" className={textCls}>las energías altas son exponencialmente menos probables</text>
        </g>
      )}
      {type === 'partition' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="62" y="88" fontSize="15" fontStyle="italic" className={amberText}>Z</text>
          <text x="88" y="88" fontSize="13" className={textCls}>=</text>
          <path d="M 138 46 L 100 46 L 124 77 L 100 108 L 138 108" strokeWidth="2.6" className={curve} />
          <text x="132" y="118" fontSize="9" fontStyle="italic" className={textCls}>j</text>
          <text x="156" y="84" fontSize="11" fontStyle="italic" className={amberText}>{'g·e^(−βε)'}</text>
          <text x="236" y="88" fontSize="10" fontStyle="italic" className={textCls}>→ F = −kT ln Z</text>
          <text x="160" y="138" fontSize="9.5" textAnchor="middle" className={textCls}>la función de partición: la suma sobre los estados del sistema</text>
        </g>
      )}
      {type === 'crystal' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {[70, 130, 190, 250].flatMap(x => [40, 75, 110].map(y => (
            <circle key={`d-${x}-${y}`} cx={x} cy={y} r="3.2" className={amberFill} stroke="none" />
          )))}
          {[70, 130, 190].flatMap(x => [40, 75, 110].map(y => (
            <line key={`h-${x}-${y}`} x1={x} y1={y} x2={x + 60} y2={y} strokeWidth="1.4" className={axis} />
          )))}
          {[70, 130, 190, 250].flatMap(x => [40, 75].map(y => (
            <line key={`v-${x}-${y}`} x1={x} y1={y} x2={x} y2={y + 35} strokeWidth="1.4" className={axis} />
          )))}
          <text x="160" y="24" fontSize="9.5" textAnchor="middle" className={amberText}>red de osciladores: 3N modos del sólido</text>
          <text x="160" y="134" fontSize="9.5" textAnchor="middle" className={textCls}>cada átomo vibra alrededor de su sitio (Einstein)</text>
        </g>
      )}
      {type === 'photon' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="46" y="22" fontSize="10" fontStyle="italic" className={textCls}>ρ(ω)</text>
          <line x1="44" y1="118" x2="306" y2="118" strokeWidth="1.6" className={axis} />
          <line x1="44" y1="20" x2="44" y2="118" strokeWidth="1.6" className={axis} />
          <text x="312" y="122" fontSize="10" fontStyle="italic" className={textCls}>ω</text>
          <path d="M 52 118 C 72 118 88 112 100 98 C 112 84 120 58 138 50 C 150 45 158 56 170 70 C 188 90 216 106 246 112 C 270 116 292 117 302 117.5" strokeWidth="2.6" className={curve} />
          <line x1="138" y1="118" x2="138" y2="47" strokeWidth="1.4" strokeDasharray="6 4" className={axis} />
          <text x="130" y="40" fontSize="9.5" textAnchor="end" className={amberText}>máx. (Wien)</text>
          <text x="170" y="136" fontSize="9.5" textAnchor="middle" className={textCls}>{'la campana de Planck: sube ∝ω² y cae como e^(−ħω/kT)'}</text>
        </g>
      )}
      {type === 'fermi' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text x="52" y="24" fontSize="10" fontStyle="italic" className={textCls}>f(E)</text>
          <line x1="48" y1="118" x2="306" y2="118" strokeWidth="1.6" className={axis} />
          <line x1="48" y1="20" x2="48" y2="118" strokeWidth="1.6" className={axis} />
          <text x="312" y="122" fontSize="10" fontStyle="italic" className={textCls}>E</text>
          <path d="M 54 44 L 176 44 L 176 106 L 300 106" strokeWidth="2.6" className={curve} />
          <line x1="176" y1="20" x2="176" y2="118" strokeWidth="1.5" strokeDasharray="6 4" className={axis} />
          <text x="168" y="30" fontSize="10" fontStyle="italic" textAnchor="end" className={amberText}>E_F</text>
          <path d="M 92 98 L 92 52 M 85 59 L 92 50 L 99 59" strokeWidth="2.2" className={curve} />
          <path d="M 130 52 L 130 98 M 123 91 L 130 100 L 137 91" strokeWidth="2.2" className={curve} />
          <text x="160" y="136" fontSize="9.5" textAnchor="middle" className={textCls}>T → 0: ocupación 1 bajo E_F · 0 encima (mar de Fermi)</text>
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
// LISTA — las notas del curso, agrupadas por lote de recepción
// ─────────────────────────────────────────────────────────────────────────────

export function SmTopicsList() {
  const { setView } = useUI()
  const { progress, masteredCount, startedCount, clearAll } = useSmProgress()

  const topics = useMemo(() => [...SM_TOPICS].sort((a, b) => a.order - b.order), [])

  const entries = Object.values(progress).filter(Boolean)
  const totalHintsUsed = entries.reduce((s, e) => s + (e?.hintsUsed ?? 0), 0)
  const totalDerivSteps = entries.reduce((s, e) => s + (e?.derivationSteps ?? 0), 0)

  const total = topics.length
  const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
          <NotebookPen className="h-6 w-6 text-amber-600 dark:text-amber-400" /> Apuntes del curso
        </h1>
        <p className="text-sm font-semibold text-muted-foreground">
          Física Estadística · Prof. Eduardo Ludeña · Lote 1 (Notas 13–18a) · Lote 2 (Notas 18p–27)
        </p>
        <p className="text-muted-foreground">
          Las <strong>notas de clase del profesor</strong> con su numeración y títulos originales conservados
          (Nota 13, 13p, 13pp, 14…), incorporadas por <strong>lotes de recepción</strong> y ordenadas como el
          curso. Cada ficha trae la <strong>viñeta</strong> (por qué importa la nota), el <strong>montaje</strong>,
          la <strong>derivación guiada paso a paso</strong>, la escalera completa de <strong>pistas graduadas</strong>{' '}
          con su aplicación, los <strong>resultados clave</strong>, las <strong>preguntas típicas de examen</strong>,
          los <strong>errores comunes</strong> y la <strong>procedencia</strong> de cada análisis.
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
                  className="stroke-amber-500 transition-all duration-500"
                  strokeDasharray={2 * Math.PI * 19}
                  strokeDashoffset={2 * Math.PI * 19 * (1 - (total > 0 ? masteredCount / total : 0))}
                />
              </svg>
              <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">{pct}%</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                <BadgeCheck className="h-4 w-4 text-emerald-600" aria-hidden />
                {masteredCount} / {total} notas dominadas
              </div>
              <div className="text-[11px] text-muted-foreground">
                Marca «Dominada» cuando puedas reproducir la derivación de la nota sin mirar — se guarda en este navegador
              </div>
            </div>
          </div>
          {(masteredCount > 0 || startedCount > 0) && (
            <button
              type="button"
              onClick={() => { if (confirm(`¿Reiniciar el progreso de las ${total} notas? Se borrarán pasos, pistas, preguntas y dominios.`)) clearAll() }}
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-transparent bg-gradient-to-r from-amber-600 to-orange-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:from-amber-700 hover:to-orange-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 sm:ml-auto"
              title="Borrar pasos, pistas, preguntas y dominios de todas las notas"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reiniciar progreso
            </button>
          )}
        </div>

        {/* Tira de estadísticas */}
        <div className="grid grid-cols-3 gap-2 border-t border-border/60 pt-3">
          <div title="Notas con actividad (pasos, pistas o preguntas)" className="flex items-center gap-2.5 rounded-lg bg-amber-50/60 px-3 py-2 transition-colors hover:bg-amber-100/70 dark:bg-amber-950/20 dark:hover:bg-amber-950/40">
            <Activity className="h-4 w-4 shrink-0 text-amber-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-amber-700 dark:text-amber-300">{startedCount}</div>
              <div className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-muted-foreground">iniciadas</div>
            </div>
          </div>
          <div title="Pistas graduadas reveladas entre todas las notas" className="flex items-center gap-2.5 rounded-lg bg-orange-50/60 px-3 py-2 transition-colors hover:bg-orange-100/70 dark:bg-orange-950/20 dark:hover:bg-orange-950/40">
            <Lightbulb className="h-4 w-4 shrink-0 text-orange-500" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-base font-bold leading-none text-orange-700 dark:text-orange-300">{totalHintsUsed}</div>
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

      {/* Lista de notas, agrupada por lote de recepción */}
      {total === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-10 text-center">
          <NotebookPen className="mx-auto h-8 w-8 text-muted-foreground/50" aria-hidden />
          <div className="mt-3 text-sm font-semibold">Las notas están en preparación</div>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            El primer lote de notas del profesor (Notas 13–18a) se está incorporando en este momento. Vuelve a cargar en unos minutos.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {([1, 2] as const).map(lote => {
            const group = topics.filter(t => t.lote === lote)
            if (group.length === 0) return null
            const masteredInGroup = group.filter(t => progress[t.id]?.mastered).length
            return (
              <section key={lote} className="space-y-2.5" aria-label={SM_LOTE_LABELS[lote]}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                    <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden /> {SM_LOTE_LABELS[lote]}
                  </h2>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {group.length} {group.length === 1 ? 'nota' : 'notas'} · {masteredInGroup} dominada{masteredInGroup === 1 ? '' : 's'}
                  </span>
                </div>
                <div className="grid gap-3">
                  {group.map((t, i) => {
                    const e = progress[t.id]
                    return (
                      <motion.div
                        key={t.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: Math.min(i * 0.04, 0.24) }}
                      >
                        <SmTopicCard
                          t={t}
                          mastered={!!e?.mastered}
                          hintsUsed={e?.hintsUsed ?? 0}
                          hintsTotal={t.hints.length}
                          derivUsed={Math.min(e?.derivationSteps ?? 0, t.derivation.steps.length)}
                          derivTotal={t.derivation.steps.length}
                          onOpen={() => setView({ name: 'sm-topic', topicId: t.id })}
                        />
                      </motion.div>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}

function SmTopicCard({ t, onOpen, mastered, hintsUsed, hintsTotal, derivUsed, derivTotal }: {
  t: SmTopic
  onOpen: () => void
  mastered: boolean
  hintsUsed: number
  hintsTotal: number
  derivUsed: number
  derivTotal: number
}) {
  return (
    <Card className={cn('cursor-pointer transition-colors hover:border-amber-400',
      mastered && 'border-emerald-300/70 bg-emerald-50/30 dark:border-emerald-800/70 dark:bg-emerald-950/20')}>
      <button
        type="button"
        className="w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        onClick={onOpen}
        aria-label={`Abrir la nota ${t.nota}: ${t.title}`}
      >
        <CardContent className="flex items-start gap-3.5 p-4">
          <div
            className="w-[104px] shrink-0 rounded-lg border border-amber-200/60 bg-gradient-to-br from-amber-50/70 to-amber-100/40 p-1.5 dark:border-amber-800/50 dark:from-amber-950/30 dark:to-amber-900/10"
            aria-hidden
          >
            <SmFigureGraph type={t.figure} />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="secondary" className="font-mono text-[10px]">{t.nota}</Badge>
              <DifficultyStars n={t.difficulty} />
              {mastered && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300" title="Marcada como «Dominada»">
                  <CheckCircle2 className="h-3 w-3" aria-hidden /> dominada
                </span>
              )}
              {hintsUsed > 0 && hintsTotal > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-300" title="Pistas graduadas reveladas en esta nota">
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
            <div className="truncate text-[11px] italic text-muted-foreground/80">{t.originalTitle}</div>
            <div className="line-clamp-2 text-xs leading-5 text-muted-foreground">{t.tagline}</div>
          </div>
          <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
        </CardContent>
      </button>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// DETALLE — la ficha completa de una nota
// ─────────────────────────────────────────────────────────────────────────────

export function SmTopicDetail({ topicId }: { topicId: string }) {
  const { setView } = useUI()
  const t = getSmTopic(topicId)
  const { progress, setHintsUsed, toggleMastered } = useSmProgress()
  const mastered = t ? !!progress[t.id]?.mastered : false
  // Destello temporal de la pista a la que lleva el enlace de una pregunta de examen.
  const [flashHint, setFlashHint] = useState<number | null>(null)

  // Registrar la visita para «Visto recientemente» (panel de inicio).
  useEffect(() => {
    if (t) recordView({ type: 'sm-topic', id: t.id, title: `${t.nota} — ${t.originalTitle}`, sectionId: t.nota })
  }, [topicId])

  if (!t) {
    return (
      <div className="rounded-lg border border-border bg-muted/30 p-8 text-center">
        <div className="text-lg font-semibold">Nota no encontrada</div>
        <p className="mt-1 text-sm text-muted-foreground">La nota solicitada no existe en el registro del curso.</p>
        <button
          type="button"
          onClick={() => setView({ name: 'sm-topics' })}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Volver a las notas
        </button>
      </div>
    )
  }

  // Anterior / siguiente dentro del orden del curso (por order).
  const sorted = [...SM_TOPICS].sort((a, b) => a.order - b.order)
  const idx = sorted.findIndex(x => x.id === t.id)
  const prev = idx > 0 ? sorted[idx - 1] : null
  const next = idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null

  // Prerrequisitos: notas previas del propio curso (sm-xx).
  const prereqs: SmTopic[] = (t.prerequisites ?? [])
    .map(id => getSmTopic(id))
    .filter((p): p is SmTopic => !!p)

  // Identificador de la nota para el pie de procedencia: 'Nota 13p' → '13P'.
  const notaSlug = t.nota.replace(/^Nota\s*/i, '').toUpperCase()

  // Lleva a la pista que ataca una pregunta de examen: la revela si aún está
  // bloqueada, hace scroll suave y la destaca un instante.
  const goToHint = (hintIndex: number) => {
    const revealed = progress[t.id]?.hintsUsed ?? 0
    if (revealed <= hintIndex) setHintsUsed(t.id, hintIndex + 1)
    setFlashHint(hintIndex)
    window.setTimeout(() => {
      document.getElementById(`sm-pista-${hintIndex}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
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
            onClick={() => setView({ name: 'sm-topics' })}
            className="mt-1 rounded-md border border-border p-1.5 text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
            title="Volver a la lista de notas"
            aria-label="Volver a las notas del curso"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="secondary" className="font-mono text-[10px]">{t.nota}</Badge>
              <Badge variant="outline" className="text-[10px]" title={SM_LOTE_LABELS[t.lote]}>Lote {t.lote}</Badge>
              <span>dificultad</span>
              <DifficultyStars n={t.difficulty} />
              <span>·</span>
              <span>{t.pages} {t.pages === 1 ? 'página' : 'páginas'}</span>
            </div>
            <h1 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{t.title}</h1>
            <p className="text-xs italic text-muted-foreground">{t.originalTitle}</p>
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
          title={mastered ? 'Quitar la marca «Dominada»' : 'Márcala cuando puedas reproducir la derivación completa sin mirar'}
        >
          <BadgeCheck className="h-4 w-4" aria-hidden />
          {mastered ? '¡Dominada!' : 'Marcar como dominada'}
        </button>
      </div>

      {/* Viñeta */}
      <Card className="border-amber-300/60 bg-gradient-to-br from-amber-50/50 to-amber-100/30 dark:border-amber-800/60 dark:from-amber-950/20 dark:to-amber-900/10">
        <CardContent className="space-y-4 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-amber-200/60 pb-3 dark:border-amber-800/50">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
              <Sparkles className="h-4 w-4" aria-hidden /> Viñeta
            </div>
            <span className="text-[10px] text-muted-foreground">por qué importa esta nota en el curso</span>
          </div>
          <BookMarkdown text={t.vignette} />
          <div className="flex justify-center rounded-xl border border-amber-200/50 bg-background/70 p-3 dark:border-amber-800/40 sm:p-4">
            <SmFigureGraph type={t.figure} large className="max-w-md" />
          </div>
        </CardContent>
      </Card>

      {/* El montaje */}
      <Card>
        <CardContent className="space-y-3 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
              <Compass className="h-4 w-4" aria-hidden /> El montaje
            </div>
            <span className="text-[10px] text-muted-foreground">los objetos, las ecuaciones y las condiciones de la nota</span>
          </div>
          <div className="space-y-2.5">
            {t.setup.map((block, i) => <BookMarkdown key={i} text={block} />)}
          </div>
        </CardContent>
      </Card>

      {/* Derivación guiada */}
      <SmDerivationSection t={t} />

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
              <div className="text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">{kr.label}</div>
              <div className="mt-1.5 overflow-x-auto py-0.5 text-center">
                <BlockMath math={kr.latex} />
              </div>
              {kr.note && <div className="mt-1.5 border-t border-border/50 pt-1.5 text-[11.5px] leading-5 text-muted-foreground">{kr.note}</div>}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pistas graduadas */}
      <SmHintsSection t={t} flash={flashHint} />

      {/* Preguntas típicas de examen */}
      <SmExamQuestionsSection t={t} onGoToHint={goToHint} />

      {/* Errores comunes */}
      <Card className="border-amber-300/50 dark:border-amber-800/50">
        <CardContent className="space-y-2.5 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
              <XCircle className="h-4 w-4" aria-hidden /> Errores comunes
            </div>
            <span className="text-[10px] text-muted-foreground">lo que cuesta puntos en esta nota</span>
          </div>
          <ul className="space-y-2">
            {t.commonMistakes.map((m, i) => (
              <li key={i} className="flex items-start gap-2.5 rounded-lg border border-red-200/60 bg-red-50/40 p-2.5 dark:border-red-900/40 dark:bg-red-950/20">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500 dark:text-red-400" aria-hidden />
                <BookMarkdown text={m} className="text-[13px] leading-6" />
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Prerrequisitos */}
      {prereqs.length > 0 && (
        <Card>
          <CardContent className="space-y-3 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                <Link2 className="h-4 w-4" aria-hidden /> Prerrequisitos
              </div>
              <span className="text-[10px] text-muted-foreground">notas previas que conviene dominar antes</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {prereqs.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setView({ name: 'sm-topic', topicId: p.id })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-background px-2.5 py-1 font-medium text-foreground transition-colors hover:border-amber-400 hover:bg-amber-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:border-amber-800/60 dark:hover:bg-amber-950/40"
                  title={`Abrir la nota prerrequisito: ${p.nota} — ${p.title}`}
                >
                  <span className="font-mono text-[10px] text-amber-700 dark:text-amber-300">{p.nota}</span>
                  <span>{p.title}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Guía de estudio */}
      <div className="flex items-start gap-2.5 rounded-lg border border-amber-300/60 bg-amber-50/60 p-4 text-[13px] leading-6 text-muted-foreground dark:border-amber-800 dark:bg-amber-950/30">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
        <div>
          Forma de estudio: intenta cada paso de la <strong>derivación guiada</strong> con lápiz y papel antes de
          revelarlo; pide una <strong>pista</strong> solo cuando tu intento se haya atascado de verdad; despliega la{' '}
          <strong>aplicación paso a paso</strong> para ver la técnica aplicada a esta nota; y marca{' '}
          <strong>«Marcar como dominada»</strong> cuando puedas reproducir la derivación completa sin mirar.
          Todo tu progreso (pasos, pistas, preguntas y dominio) se guarda en este navegador.
        </div>
      </div>

      {/* Anterior / siguiente */}
      <div className="flex items-stretch justify-between gap-3 pt-1">
        {prev ? (
          <button
            type="button"
            onClick={() => setView({ name: 'sm-topic', topicId: prev.id })}
            className="group flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border p-3 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
          >
            <ChevronLeft className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden />
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-muted-foreground">Anterior · {prev.nota}</div>
              <div className="truncate text-sm font-medium">{prev.title}</div>
            </div>
          </button>
        ) : <div className="flex-1" />}
        {next ? (
          <button
            type="button"
            onClick={() => setView({ name: 'sm-topic', topicId: next.id })}
            className="group flex min-w-0 flex-1 items-center justify-end gap-2 rounded-lg border border-border p-3 text-right transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-muted-foreground">Siguiente · {next.nota}</div>
              <div className="truncate text-sm font-medium">{next.title}</div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden />
          </button>
        ) : <div className="flex-1" />}
      </div>

      {/* Pie de procedencia */}
      <div className="flex items-start gap-2.5 rounded-lg border border-dashed border-border/70 bg-muted/20 px-3.5 py-2.5 text-[11px] leading-5 text-muted-foreground">
        <BookMarked className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600/70 dark:text-amber-400/70" aria-hidden />
        <div>
          <span className="font-semibold">Fuente:</span> {t.nota} — {t.originalTitle} · {t.pages}{' '}
          {t.pages === 1 ? 'página' : 'páginas'} · análisis:{' '}
          <span className="font-mono text-[10px]">statistical-knowledge/notes/NOTA_{notaSlug}.md</span> · transcripción VLM:{' '}
          <span className="font-mono text-[10px]">TRANS-L{t.lote}-N{notaSlug}.md</span>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// DERIVACIÓN GUIADA — stepper paso a paso persistido (localStorage).
// ─────────────────────────────────────────────────────────────────────────────

function SmDerivationSection({ t }: { t: SmTopic }) {
  const { progress, setDerivationSteps } = useSmProgress()
  const total = t.derivation.steps.length
  const shown = Math.min(progress[t.id]?.derivationSteps ?? 0, total)
  const done = shown >= total

  const showStep = (n: number) => setDerivationSteps(t.id, Math.min(n, total))

  return (
    <div className="overflow-hidden rounded-xl border border-amber-300/60 bg-gradient-to-b from-amber-50/30 to-transparent dark:border-amber-800/70 dark:from-amber-950/20">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/60 px-4 py-3 dark:border-amber-800/60">
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
          <Footprints className="h-4 w-4" aria-hidden /> Derivación guiada
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="font-mono" aria-live="polite">Paso {shown} de {total}</span>
          {shown > 0 && (
            <button
              type="button"
              onClick={() => setDerivationSteps(t.id, 0)}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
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
          className="h-full bg-amber-400 transition-all duration-300"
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
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-[10px] font-bold tabular-nums text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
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
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 bg-amber-50/60 px-3 py-1.5 text-[11px] font-semibold text-amber-800 transition-all hover:border-amber-500 hover:bg-amber-100/70 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50"
              aria-label={`Revelar el paso ${Math.min(shown + 1, total)} de ${total} de la derivación`}
            >
              Revelar paso siguiente ({Math.min(shown + 1, total)}/{total})
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => showStep(total)}
              className="text-[10.5px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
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

const SM_HINT_STYLES: Record<PotentialHintKind, {
  icon: typeof Lightbulb
  border: string
  chip: string
  iconColor: string
  bar: string
  short: string
}> = {
  reconocimiento: {
    icon: Lightbulb,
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
    border: 'border-l-orange-400',
    chip: 'bg-orange-100 dark:bg-orange-900/50',
    iconColor: 'text-orange-600 dark:text-orange-300',
    bar: 'bg-orange-400',
    short: 'Interpretar',
  },
  verificacion: {
    icon: Footprints,
    border: 'border-l-emerald-400',
    chip: 'bg-emerald-100 dark:bg-emerald-900/50',
    iconColor: 'text-emerald-600 dark:text-emerald-300',
    bar: 'bg-emerald-400',
    short: 'Verificar',
  },
}

function SmHintsSection({ t, flash }: { t: SmTopic; flash: number | null }) {
  const { progress, setHintsUsed } = useSmProgress()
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
            <span className="font-mono" aria-live="polite">Pista {revealed} de {total}</span>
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
          La escalera completa de esta nota: <strong>reconoce</strong> la situación → <strong>plántalo</strong>{' '}
          (objetos y condiciones) → aplica la <strong>técnica</strong> → <strong>interpreta</strong> el resultado →{' '}
          <strong>verifica</strong>. Cada pista trae además su <strong>aplicación paso a paso</strong> a esta nota:
          despliégala solo cuando tu propio intento se haya atascado de verdad.{' '}
          <span className="font-mono text-[10px]">({totalSmAppSteps(t)} pasos de aplicación en total)</span>
        </p>

        {/* Peldaños */}
        <div className="space-y-2 px-4 pb-4">
          {t.hints.map((h, i) => {
            const meta = SM_HINT_STYLES[h.kind]
            const Icon = meta.icon
            if (i < revealed) {
              return (
                <motion.div
                  key={h.id}
                  id={`sm-pista-${i}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn('rounded-lg border border-l-[3px] bg-card p-3 transition-shadow duration-500', meta.border,
                    flash === i && 'ring-2 ring-amber-400/80 ring-offset-2 ring-offset-background')}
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
                    <SmHintApplication topicId={t.id} hintIndex={i} app={h.application} meta={meta} />
                  )}
                </motion.div>
              )
            }
            if (i === revealed) {
              // El siguiente peldaño: botón de revelado explícito.
              return (
                <button
                  key={h.id}
                  id={`sm-pista-${i}`}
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
                id={`sm-pista-${i}`}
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
              <strong>marca «Dominada»</strong> cuando salga sin mirar.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// APLICACIÓN de una pista a ESTA nota: stepper paso a paso persistido por
// (topicId, hintIndex) — réplica del HintApplication de book-potentials-view.
// ─────────────────────────────────────────────────────────────────────────────

function SmHintApplication({ topicId, hintIndex, app, meta }: {
  topicId: string
  hintIndex: number
  app: NonNullable<PotentialHint['application']>
  meta: (typeof SM_HINT_STYLES)[PotentialHintKind]
}) {
  const { progress, setAppSteps } = useSmProgress()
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
        className="group inline-flex items-center gap-1.5 rounded-full border border-dashed border-border bg-muted/30 px-3 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/60 hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
        aria-expanded={false}
        aria-label={`Desplegar la aplicación de la pista ${hintIndex + 1} a esta nota, ${total} pasos`}
      >
        <PlayCircle className="h-3.5 w-3.5 transition-transform group-hover:scale-110" aria-hidden />
        Aplicación a esta nota · {total} pasos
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
            className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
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
              Revelar paso siguiente ({Math.min(shown + 1, total)}/{total})
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => showStep(total)}
              className="text-[10.5px] font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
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

function SmExamQuestionsSection({ t, onGoToHint }: { t: SmTopic; onGoToHint: (hintIndex: number) => void }) {
  const { progress, toggleQuestion } = useSmProgress()
  const doneSet = new Set(progress[t.id]?.questionsDone ?? [])
  const done = t.examQuestions.filter(q => doneSet.has(q.id)).length

  return (
    <Card>
      <CardContent className="space-y-2.5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
            <GraduationCap className="h-4 w-4" aria-hidden /> Preguntas típicas de examen
          </div>
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground" aria-live="polite">
            {done}/{t.examQuestions.length} listas
          </span>
        </div>
        <p className="text-[12px] leading-5 text-muted-foreground">
          Marca cada pregunta cuando sepas responderla de principio a fin — el enlace lleva directo a la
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
                    : 'border-border bg-card hover:border-amber-300/60')}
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
                    ataca la pista {hintTarget + 1}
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
