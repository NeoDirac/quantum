'use client'

// ════════════════════════════════════════════════════════════════════════════
// SM VISUALS · BLOQUE 1 — FUNDAMENTOS (Notas 13–18a)
// ════════════════════════════════════════════════════════════════════════════
// Visualizaciones interactivas y animadas de las clases de fundamentos:
//   1 · La tabla de 4 partículas en 2 niveles …………………… (Nota 14)
//   2 · El oscilador y su órbita en el plano de fase ………… (Nota 13)
//   3 · La N-esfera y la cáscara de energía (Cavalieri) ……… (Nota 13p)
//   4 · El paseo aleatorio y la campana …………………………… (Nota 14p)
//   5 · Expandir el gas: Ω ∝ Vᴺ → S = Nk ln V …………………… (Nota 15)
//   6 · El ensemble: promedio temporal = promedio conjunto … (Notas 16 y 32)
//   7 · Sistema + reservorio: cómo nace e^(−βE) ………………… (Nota 17)
//   8 · MB · BE · FD: tres maneras de contar …………………… (Notas 18, 19, 21 y 23)
// Toda la física mostrada es la estándar de estas notas; los números que las
// acompañan se calculan en vivo. Sin dependencias nuevas.

import { useRef, useState } from 'react'
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react'
import { InlineMath } from 'react-katex'
import { cn } from '@/lib/utils'
import {
  ChipStat, ControlButton, PlayControls, RangeControl, VisualCanvas, VisualFrame,
  fmt, popcount, usePrefersReducedMotion, useRaf, useTicker,
} from './shared'

// ─────────────────────────────────────────────────────────────────────────────
// 1 · LA TABLA DE 4 PARTÍCULAS EN 2 NIVELES (Nota 14) — la tabla ancla del
//     profesor: 16 microestados (A–P), 5 macroestados (I–V), Ω = N!/∏nᵢ!.
// ─────────────────────────────────────────────────────────────────────────────

const PARTICLE_COLORS = ['#d97706', '#059669', '#7c3aed', '#e11d48'] // a b c d
const PARTICLES = ['a', 'b', 'c', 'd']
const ROMAN = ['I', 'II', 'III', 'IV', 'V']

export function CountingTableVisual() {
  const reduced = usePrefersReducedMotion()
  const [idx, setIdx] = useState(0)          // microestado 0…15 (A…P)
  const [playing, setPlaying] = useState(!reduced)

  useTicker(playing, 1150, () => setIdx(i => (i + 1) % 16))

  const nUp = popcount(idx)                   // nº de partículas en ε₂
  const letter = String.fromCharCode(65 + idx) // A…P
  const MACROS = [0, 1, 2, 3, 4].map(n2 => ({ n2, n1: 4 - n2, omega: [1, 4, 6, 4, 1][n2] }))
  const levelY = (lvl: 1 | 2) => (lvl === 1 ? 152 : 58)

  return (
    <VisualFrame
      title="La tabla de 4 partículas en 2 niveles · Nota 14"
      caption={<>La tabla ancla del profesor: cuatro partículas <InlineMath>{'a,b,c,d'}</InlineMath> («physically identical» pero etiquetadas) en dos niveles <InlineMath>{'\\varepsilon_1,\\ \\varepsilon_2'}</InlineMath>. Cada microestado (A–P) es UNA asignación; el macroestado (I–V) solo mira CUÁNTAS hay en cada nivel. El conteo <InlineMath>{'\\Omega=\\frac{N!}{\\prod n_i!}'}</InlineMath> da 1·4·6·4·1, y las probabilidades <InlineMath>{'P_J=\\Omega_J/r^N'}</InlineMath> suman 16/16.</>}
      controls={
        <>
          <ControlButton label={playing ? 'Pausar el recorrido' : 'Recorrer los 16 microestados'} onClick={() => setPlaying(p => !p)} active={playing}>
            {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
          </ControlButton>
          <ControlButton label="Microestado siguiente" onClick={() => { setPlaying(false); setIdx(i => (i + 1) % 16) }}>
            <SkipForward className="h-4 w-4" aria-hidden />
          </ControlButton>
          <ControlButton label="Volver al microestado A" onClick={() => setIdx(0)}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          </ControlButton>
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="microestado">{letter} · {idx + 1}/16</ChipStat>
            <ChipStat label="macroestado">{ROMAN[nUp]} · (n₁,n₂)=({4 - nUp},{nUp})</ChipStat>
          </span>
        </>
      }
      footer={
        <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-5" aria-label="Los cinco macroestados y sus conteos">
          {MACROS.map((m, j) => {
            const current = j === nUp
            const firstMicro = (1 << m.n2) - 1
            return (
              <li key={j}>
                <button
                  type="button"
                  onClick={() => { setPlaying(false); setIdx(firstMicro) }}
                  aria-current={current ? 'true' : undefined}
                  className={cn('w-full rounded-lg border px-2 py-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60',
                    current ? 'border-amber-400 bg-amber-100/80 shadow-sm dark:border-amber-500 dark:bg-amber-950/50'
                      : 'border-border/70 bg-background/60 hover:border-amber-300 dark:hover:border-amber-700')}
                  title={`Macroestado ${ROMAN[j]}: n₁=${m.n1}, n₂=${m.n2} → Ω=${m.omega} (microestados ${ROMAN[j]})`}
                >
                  <span className="flex items-baseline justify-between gap-1">
                    <span className={cn('font-mono text-[11px] font-bold', current ? 'text-amber-700 dark:text-amber-300' : 'text-muted-foreground')}>{ROMAN[j]}</span>
                    <span className="font-mono text-[10px] text-muted-foreground">({m.n1},{m.n2})</span>
                  </span>
                  <span className="mt-1 block h-8" aria-hidden>
                    <span className="flex h-full items-end">
                      <span className={cn('block w-full rounded-sm transition-all', current ? 'bg-amber-500' : 'bg-amber-300/70 dark:bg-amber-700/60')} style={{ height: `${(m.omega / 6) * 100}%` }} />
                    </span>
                  </span>
                  <span className="mt-0.5 flex items-baseline justify-between gap-1 font-mono text-[9.5px] text-muted-foreground">
                    <span>Ω={m.omega}</span>
                    <span>{m.omega}/16</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      }
    >
      <VisualCanvas ariaLabel={`Microestado ${letter}: las partículas a, b, c y d repartidas entre los niveles ε1 y ε2. Macroestado ${ROMAN[nUp]}.`}>
        <defs>
          <marker id="qn-arrow-energy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" className="fill-muted-foreground/50" />
          </marker>
        </defs>
        <line x1="34" y1="160" x2="34" y2="42" strokeWidth="1.3" markerEnd="url(#qn-arrow-energy)" className="stroke-muted-foreground/40" />
        <text x="30" y="36" fontSize="9.5" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">E</text>

        {/* los dos niveles */}
        <line x1="48" y1={levelY(2)} x2="312" y2={levelY(2)} strokeWidth="2" className="stroke-amber-500" strokeLinecap="round" />
        <line x1="48" y1={levelY(1)} x2="312" y2={levelY(1)} strokeWidth="2" className="stroke-amber-500" strokeLinecap="round" />
        <text x="44" y={levelY(2) - 6} fontSize="12" fontStyle="italic" textAnchor="start" className="fill-amber-700 dark:fill-amber-300">ε₂</text>
        <text x="44" y={levelY(1) - 6} fontSize="12" fontStyle="italic" textAnchor="start" className="fill-amber-700 dark:fill-amber-300">ε₁</text>

        {/* partículas a b c d — visibles, etiquetadas, saltando entre niveles */}
        {PARTICLES.map((p, k) => {
          const up = ((idx >> k) & 1) === 1
          const x = 88 + k * 62
          const y = levelY(up ? 2 : 1) - 12
          return (
            <g key={p} style={{ transform: `translateY(${y - 100}px)`, transition: 'transform 420ms cubic-bezier(.34,1.3,.64,1)' }}>
              <circle cx={x} cy="100" r="11" fill={PARTICLE_COLORS[k]} stroke="none" opacity="0.92" />
              <text x={x} y="103.5" fontSize="10" fontWeight="700" textAnchor="middle" fill="#fff">{p}</text>
            </g>
          )
        })}

        <text x="180" y="188" fontSize="10.5" textAnchor="middle" className="fill-muted-foreground">
          microestado <tspan className="fill-amber-700 dark:fill-amber-300" fontWeight="700">{letter}</tspan>
          {' · '}en ε₂: <tspan fontWeight="700">{PARTICLES.filter((_, k) => (idx >> k) & 1).join(',') || '—'}</tspan>
          {' · '}en ε₁: <tspan fontWeight="700">{PARTICLES.filter((_, k) => !((idx >> k) & 1)).join(',') || '—'}</tspan>
        </text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 2 · EL OSCILADOR Y SU ÓRBITA DE FASE (Nota 13) — el punto (q, p) recorre la
//     elipse E = p²/2m + kq²/2 mientras la masa oscila al otro lado de la
//     pantalla. Dos representaciones, un mismo sistema.
// ─────────────────────────────────────────────────────────────────────────────

export function OscillatorPhaseVisual() {
  const reduced = usePrefersReducedMotion()
  const [playing, setPlaying] = useState(!reduced)
  const [t, setT] = useState(0)
  useRaf(playing, dt => setT(x => x + dt))

  const w = 1.5
  const q = Math.cos(w * t)
  const p = -Math.sin(w * t)                       // p ∝ dq/dt
  const cx = 265, cy = 105, rx = 62, ry = 46
  const px = cx + rx * q
  const py = cy - ry * p                           // p hacia arriba
  const massX = 72 + 30 * q
  const spring = (() => {
    const x0 = 26, x1 = massX - 15, y = 100, n = 6
    let d = `M ${x0} ${y}`
    for (let i = 1; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n
      d += i % 2 === 0 ? ` L ${x.toFixed(1)} ${y}` : ` L ${x.toFixed(1)} ${y + 9}`
    }
    return d
  })()

  return (
    <VisualFrame
      title="El oscilador y su órbita en el plano de fase · Nota 13"
      caption={<>A la izquierda, el sistema físico: una masa unida a un muelle. A la derecha, el MISMO instante en el espacio de fases <InlineMath>{'(q, p)'}</InlineMath>: el punto recorre la elipse de energía <InlineMath>{'E=\\frac{p^2}{2m}+\\frac{kq^2}{2}'}</InlineMath>, cuya área encerrada es la acción <InlineMath>{'J=\\oint p\\,dq'}</InlineMath> (región ámbar). Como <InlineMath>{'E'}</InlineMath> se conserva, la órbita es cerrada: sobre esa curva (y su casquete de grosor <InlineMath>{'\\Delta E'}</InlineMath>) es que se cuentan los microestados.</>}
      controls={
        <>
          <PlayControls playing={playing} onToggle={() => setPlaying(p => !p)} onReset={() => setT(0)} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="q">{fmt(q, 2)}</ChipStat>
            <ChipStat label="p">{fmt(p, 2)}</ChipStat>
            <ChipStat label="E">constante</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel="Una masa oscila sujeta a un muelle mientras, a la derecha, su punto de fase recorre una elipse en el plano q p, con el área interior sombreada.">
        {/* muro + muelle + masa */}
        <line x1="20" y1="55" x2="20" y2="145" strokeWidth="2.5" className="stroke-muted-foreground/50" />
        {[62, 76, 90, 104, 118, 132].map(y => <line key={y} x1="14" y1={y} x2="20" y2={y - 7} strokeWidth="1.2" className="stroke-muted-foreground/40" />)}
        <path d={spring} strokeWidth="1.6" fill="none" strokeLinejoin="round" className="stroke-muted-foreground/60" />
        <rect x={massX - 14} y="86" width="28" height="28" rx="4" className="fill-amber-400/90 stroke-amber-600 dark:fill-amber-500/80 dark:stroke-amber-300" />
        <text x={massX} y="105" fontSize="11" fontStyle="italic" fontWeight="700" textAnchor="middle" fill="#fff">m</text>
        <text x="72" y="158" fontSize="9" textAnchor="middle" className="fill-muted-foreground">sistema físico</text>

        {/* plano de fase */}
        <line x1={cx - rx - 22} y1={cy} x2={cx + rx + 24} y2={cy} strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <line x1={cx} y1={cy + ry + 18} x2={cx} y2={cy - ry - 16} strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <text x={cx + rx + 26} y={cy + 3} fontSize="10" fontStyle="italic" className="fill-muted-foreground">q</text>
        <text x={cx - 4} y={cy - ry - 19} fontSize="10" fontStyle="italic" className="fill-muted-foreground">p</text>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} className="fill-amber-400/15" strokeWidth="0" />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" strokeWidth="2.2" className="stroke-amber-600 dark:stroke-amber-400" />
        <line x1={px} y1={cy} x2={px} y2={py} strokeWidth="1" strokeDasharray="3 3" className="stroke-muted-foreground/40" />
        <line x1={cx} y1={py} x2={px} y2={py} strokeWidth="1" strokeDasharray="3 3" className="stroke-muted-foreground/40" />
        <circle cx={px} cy={py} r="5" className="fill-amber-600 dark:fill-amber-300" stroke="none" />
        <text x={cx} y={cy + ry + 14} fontSize="9" textAnchor="middle" className="fill-muted-foreground">área = J = ∮ p dq</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 3 · LA N-ESFERA Y LA CÁSCARA DE ENERGÍA (Nota 13p) — Cavalieri: en dimensión
//     alta, casi todo el volumen de la esfera vive en una cáscara delgada.
// ─────────────────────────────────────────────────────────────────────────────

export function SphereShellVisual() {
  const [n, setN] = useState(18)
  const [E, setE] = useState(1.2)
  const dE = 0.25
  const c = 128, R = 72
  const Rout = R
  const Rin = R * Math.sqrt(E / (E + dE))
  const frac = 1 - Math.pow(E / (E + dE), n / 2)
  const alpha = n / 2 - 1
  const ox = 282, oy = 152, ow = 74, oh = 74   // mini-gráfica Ω(E)

  return (
    <VisualFrame
      title="La N-esfera y la cáscara de energía · Nota 13p"
      caption={<>El espacio de momentos de <InlineMath>{'N'}</InlineMath> partículas es una esfera de <InlineMath>{'3N'}</InlineMath> dimensiones y radio <InlineMath>{'R=\\sqrt{2mE}'}</InlineMath>. Los microestados con energía entre <InlineMath>{'E'}</InlineMath> y <InlineMath>{'E+\\Delta E'}</InlineMath> forman una CÁSCARA (ámbar). El ancla del apunte: la esfera <InlineMath>{'W(R)=\\tfrac43\\pi R^3'}</InlineMath> con derivada <InlineMath>{'\\sigma(R)=4\\pi R^2'}</InlineMath> — contar el volumen equivale a integrar la superficie (Cavalieri). Y el dato que cambia la intuición: en dimensión alta, la cáscara delgada ¡ya es casi toda la esfera!</>}
      controls={
        <>
          <RangeControl label="dimensión n = 3N" value={n} min={2} max={60} step={1} onChange={setN} display={`n=${n}`} />
          <RangeControl label="energía" value={E} min={0.5} max={3} step={0.05} onChange={setE} display={`E±${fmt(dE, 2)}`} />
          <span className="ml-auto"><ChipStat label="volumen en la cáscara">{fmt(frac * 100, 0)}%</ChipStat></span>
        </>
      }
    >
      <VisualCanvas ariaLabel={`Esfera con una cáscara entre E y E más delta E resaltada; en dimensión ${n}, el ${Math.round(frac * 100)} por ciento del volumen está en la cáscara, y la curva de Omega crece como E elevado a ${alpha.toFixed(0)}.`}>
        {/* sección de la N-esfera */}
        <circle cx={c} cy={92} r={Rout} className="fill-muted/50" strokeWidth="0" />
        <circle cx={c} cy={92} r={Rout} fill="none" strokeWidth="2.2" className="stroke-amber-600 dark:stroke-amber-400" />
        <circle cx={c} cy={92} r={Rin} className="fill-background/95" strokeWidth="0" />
        <circle cx={c} cy={92} r={Rin} fill="none" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-muted-foreground/50" />
        <line x1={c} y1={92} x2={c + Rout} y2={92} strokeWidth="1" strokeDasharray="3 3" className="stroke-muted-foreground/40" />
        <text x={c + Rout / 2 - 4} y={87} fontSize="9" textAnchor="middle" className="fill-muted-foreground">R=√(2mE)</text>
        <text x={c + (Rin + Rout) / 2} y={92 + Rout * 0.72} fontSize="9" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300">cáscara</text>
        <text x={c} y="186" fontSize="9.5" textAnchor="middle" className="fill-muted-foreground">
          la cáscara delgada contiene el <tspan fontWeight="700" className="fill-amber-700 dark:fill-amber-300">{fmt(frac * 100, 0)}%</tspan> del volumen
        </text>

        {/* mini-gráfica Ω(E) ∝ E^(n/2−1) */}
        <line x1={ox} y1={oy} x2={ox + ow + 8} y2={oy} strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <line x1={ox} y1={oy - oh - 12} x2={ox} y2={oy} strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <text x={ox - 4} y={oy - oh - 14} fontSize="9" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">Ω(E)</text>
        <text x={ox + ow + 12} y={oy + 3} fontSize="9" fontStyle="italic" className="fill-muted-foreground">E</text>
        <path d={(() => {
          const pts: string[] = []
          for (let i = 0; i <= 40; i++) {
            const e = 0.5 + (i / 40) * 2.5
            const x = ox + ((e - 0.5) / 2.5) * ow
            const v = Math.pow(e / 3, alpha) * oh
            pts.push(i === 0 ? `M ${x.toFixed(1)} ${(oy - v).toFixed(1)}` : `L ${x.toFixed(1)} ${(oy - v).toFixed(1)}`)
          }
          return pts.join(' ')
        })()} fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-amber-600 dark:stroke-amber-400" />
        <circle cx={ox + ((E - 0.5) / 2.5) * ow} cy={oy - Math.pow(E / 3, alpha) * oh} r="3.2" className="fill-amber-600 dark:fill-amber-300" stroke="none" />
        <text x={ox + ow / 2} y={oy + 16} fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">Ω ∝ E^(n/2−1)</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 3b · LA FUNCIÓN Γ: EL FACTORIAL CONTINUO (Nota 13pp) — la curva de Gamma con
//      la escalera Γ(n+1) = n!, el diamante Γ(½) = √π y la recursión en vivo.
// ─────────────────────────────────────────────────────────────────────────────

/** Aproximación de Lanczos (g=7, 9 coeficientes) — Γ(x) precisa en el navegador. */
const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028,
  771.32342877765313, -176.61502916214059, 12.507343278686905,
  -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
]
function gammaFn(z: number): number {
  if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaFn(1 - z))
  let a = LANCZOS[0]
  const x0 = z - 1
  for (let i = 1; i < 9; i++) a += LANCZOS[i] / (x0 + i)
  const t = x0 + 7.5
  return Math.sqrt(2 * Math.PI) * Math.pow(t, x0 + 0.5) * Math.exp(-t) * a
}

export function GammaLadderVisual() {
  const [x, setX] = useState(0.5)
  const gx = gammaFn(x)
  const gx1 = gammaFn(x + 1)          // el valor verdadero de la recursión (para el chip)
  const gx1v = gammaFn(Math.min(x + 1, 5))  // el punto hueco dibujado (dentro del lienzo)

  // lienzo: x ∈ [0.3, 5.2] → px [46, 344] · Γ ∈ [0, 26] → px [172, 38]
  const xMin = 0.3, xMax = 5.2, gMax = 26
  const px = (v: number) => 46 + ((v - xMin) / (xMax - xMin)) * 298
  const py = (v: number) => 172 - (Math.min(v, gMax) / gMax) * 134
  const curve = (() => {
    const pts: string[] = []
    for (let i = 0; i <= 110; i++) {
      const xv = 0.32 + (i / 110) * 4.85
      const gv = gammaFn(xv)
      if (gv > gMax) break
      pts.push(i === 0 ? `M ${px(xv).toFixed(1)} ${py(gv).toFixed(1)}` : `L ${px(xv).toFixed(1)} ${py(gv).toFixed(1)}`)
    }
    return pts.join(' ')
  })()
  const ladder = [1, 2, 3, 4, 5].map(n => ({ n, v: gammaFn(n) }))
  const halfX = x + 1 <= 5.05
  const arc = halfX
    ? `M ${px(x)} ${py(gx) - 7} Q ${px(x) + (px(x + 1) - px(x)) / 2} ${Math.min(py(gx), py(gx1v)) - 20} ${px(x + 1)} ${py(gx1v) + (gx1v > gx ? -7 : 9)}`
    : ''

  return (
    <VisualFrame
      title="La función Γ: el factorial continuo · Nota 13pp"
      caption={<>La herramienta del conteo: <InlineMath>{'\\Gamma(z)=\\int_0^\\infty e^{-t}\\,t^{z-1}\\,dt'}</InlineMath>. En los enteros cae la escalera <InlineMath>{'\\Gamma(n+1)=n!'}</InlineMath> (los puntos: 1, 1, 2, 6, 24…), en los medios enteros cuelga <InlineMath>{'\\Gamma(\\tfrac12)=\\sqrt\\pi'}</InlineMath> (el diamante) y entre ambos corre la recursión <InlineMath>{'\\Gamma(z+1)=z\\,\\Gamma(z)'}</InlineMath>: pulsa «subir un peldaño» y mira cómo <InlineMath>{'x\\to x+1'}</InlineMath> multiplica el valor por <InlineMath>{'x'}</InlineMath>. El destino físico (Nota 13p): los volúmenes de las N-esferas traen <InlineMath>{'\\Gamma(\\tfrac N2)'}</InlineMath> y <InlineMath>{'\\Gamma(\\tfrac{3N}2+1)'}</InlineMath> — con <InlineMath>{'N\\sim10^{23}'}</InlineMath> evaluarlas directamente es imposible: ésa es la señal de que el curso necesitará a Stirling.</>}
      controls={
        <>
          <RangeControl label="x" value={x} min={0.5} max={5} step={0.05} onChange={setX} display={`x=${fmt(x, 2)}`} />
          <ControlButton label="Subir un peldaño: x → x+1, la recursión Γ(x+1) = x·Γ(x)" onClick={() => setX(v => Math.min(v + 1, 5))}>
            <span className="px-1 text-[10px] font-bold">x→x+1</span>
          </ControlButton>
          <ControlButton label="Volver a x = ½" onClick={() => setX(0.5)}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          </ControlButton>
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="Γ(x)">{fmt(gx, 3)}</ChipStat>
            <ChipStat label="Γ(x+1)=x·Γ(x)">{fmt(gx1, 3)}</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel={`Curva de la función Gamma: desciende desde la izquierda hasta un mínimo cerca de x igual a uno y medio, y sube hasta 24 en x igual a cinco. Los puntos del factorial en los enteros, el diamante de Gamma de un medio igual a raíz de pi, y el punto móvil en x igual a ${fmt(x, 2)} con valor ${fmt(gx, 3)}.`}>
        {/* ejes */}
        <line x1="46" y1="172" x2="344" y2="172" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <line x1="46" y1="172" x2="46" y2="34" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <text x="38" y="30" fontSize="9.5" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">Γ(x)</text>
        {[1, 2, 3, 4, 5].map(n => (
          <g key={n}>
            <line x1={px(n)} y1="172" x2={px(n)} y2="176" strokeWidth="1" className="stroke-muted-foreground/40" />
            <text x={px(n)} y="186" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">{n}</text>
          </g>
        ))}
        <line x1="42" y1={py(1)} x2="46" y2={py(1)} strokeWidth="1" className="stroke-muted-foreground/40" />
        <text x="40" y={py(1) + 3} fontSize="8.5" textAnchor="end" className="fill-muted-foreground">1</text>
        <line x1="42" y1={py(24)} x2="46" y2={py(24)} strokeWidth="1" className="stroke-muted-foreground/40" />
        <text x="40" y={py(24) + 3} fontSize="8.5" textAnchor="end" className="fill-muted-foreground">24</text>

        {/* la curva */}
        <path d={curve} fill="none" strokeWidth="2.2" strokeLinecap="round" className="stroke-amber-600 dark:stroke-amber-400" />

        {/* la escalera Γ(n+1) = n! */}
        {ladder.map(({ n, v: vRaw }) => {
          const v = Math.round(vRaw * 1e6) / 1e6   // 1.9999998 → 2 (Lanczos es exacto a 15 dígitos)
          return (
            <g key={`l${n}`}>
              <circle cx={px(n)} cy={py(v)} r="3.2" className="fill-amber-600 dark:fill-amber-300" stroke="none" />
              <text
                x={n === 5 ? px(n) - 9 : px(n)} y={py(v) - 7} fontSize="8.5"
                textAnchor={n === 5 ? 'end' : 'middle'} fontWeight="600"
                className="fill-amber-700 dark:fill-amber-300"
              >
                {v % 1 === 0 ? v : fmt(v, 2)}
              </text>
            </g>
          )
        })}

        {/* el diamante Γ(½) = √π */}
        <path d={`M ${px(0.5)} ${py(Math.sqrt(Math.PI)) - 6} L ${px(0.5) + 5} ${py(Math.sqrt(Math.PI))} L ${px(0.5)} ${py(Math.sqrt(Math.PI)) + 6} L ${px(0.5) - 5} ${py(Math.sqrt(Math.PI))} Z`} className="fill-emerald-600 dark:fill-emerald-400" stroke="none" />
        <text x={px(0.5) + 8} y={py(Math.sqrt(Math.PI)) - 16} fontSize="8.5" fontWeight="600" className="fill-emerald-700 dark:fill-emerald-300">Γ(½)=√π</text>

        {/* el punto móvil y el peldaño de la recursión */}
        <line x1={px(x)} y1="172" x2={px(x)} y2={py(gx)} strokeWidth="1" strokeDasharray="4 3" className="stroke-muted-foreground/50" />
        {halfX && (
          <>
            <line x1={px(x + 1)} y1="172" x2={px(x + 1)} y2={py(gx1v)} strokeWidth="1" strokeDasharray="4 3" className="stroke-muted-foreground/50" />
            <path d={arc} fill="none" strokeWidth="1.6" className="stroke-amber-500/90" />
            <text x={px(x) + (px(x + 1) - px(x)) / 2} y={Math.min(py(gx), py(gx1v)) - 24} fontSize="9" textAnchor="middle" fontWeight="700" className="fill-amber-700 dark:fill-amber-300">× {fmt(x, 1)}</text>
          </>
        )}
        <circle cx={px(x)} cy={py(gx)} r="4.5" className="fill-amber-600 dark:fill-amber-300" stroke="none" />
        <text
          x={px(x) + (x > 3.6 ? -13 : 10)}
          y={py(gx) + (x > 3.6 ? -13 : -12)}
          fontSize="8.5" textAnchor={x > 3.6 ? 'end' : 'start'} fontWeight="700"
          className="fill-amber-700 dark:fill-amber-300"
        >
          {fmt(gx, 2)}
        </text>

        <text x="196" y="197" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">la escalera de los enteros ES el factorial: Γ(n+1) = n!</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 4 · EL PASEO ALEATORIO Y LA CAMPANA (Nota 14p) — 160 caminantes dan pasos
//     aleatorios; el histograma de posiciones converge a la gaussiana σ=√t.
// ─────────────────────────────────────────────────────────────────────────────

const N_WALKERS = 160
const WALK_BINS = 33                     // posiciones −16 … +16

interface WalkState { walkers: number[]; hist: number[] }
const walkInit = (): WalkState => ({ walkers: Array(N_WALKERS).fill(0), hist: Array(WALK_BINS).fill(0) })

export function RandomWalkVisual() {
  const reduced = usePrefersReducedMotion()
  const [playing, setPlaying] = useState(!reduced)
  const [steps, setSteps] = useState(0)
  const [sim, setSim] = useState<WalkState>(walkInit)

  useTicker(playing, 130, () => {
    setSim(prev => {
      const w = [...prev.walkers]
      const h = [...prev.hist]
      for (let i = 0; i < N_WALKERS; i++) {
        const old = w[i]
        w[i] = old + (Math.random() < 0.5 ? -1 : 1)
        const bOld = old + 16
        if (bOld >= 0 && bOld < WALK_BINS) h[bOld] = Math.max(0, h[bOld] - 1)
        const bNew = w[i] + 16
        if (bNew >= 0 && bNew < WALK_BINS) h[bNew]++
      }
      return { walkers: w, hist: h }
    })
    setSteps(s => s + 1)
  })

  const sigma = Math.sqrt(steps)
  const sigmaEmp = (() => {
    const w = sim.walkers
    const mean = w.reduce((s, x) => s + x, 0) / N_WALKERS
    return Math.sqrt(w.reduce((s, x) => s + (x - mean) ** 2, 0) / N_WALKERS)
  })()
  const maxCount = Math.max(2, ...sim.hist)
  const binW = 316 / WALK_BINS
  const xOfPos = (pos: number) => 22 + (pos + 16) * binW
  const gaussPath = (() => {
    if (steps < 1) return ''
    const s = Math.max(sigma, 0.8)
    const pts: string[] = []
    for (let i = 0; i <= 48; i++) {
      const pos = -3.2 * s + (i / 48) * 6.4 * s
      const expected = N_WALKERS * Math.exp(-(pos * pos) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI))
      pts.push(i === 0 ? `M ${xOfPos(pos).toFixed(1)} ${(168 - (expected / maxCount) * 118).toFixed(1)}` : `L ${xOfPos(pos).toFixed(1)} ${(168 - (expected / maxCount) * 118).toFixed(1)}`)
    }
    return pts.join(' ')
  })()

  return (
    <VisualFrame
      title="El paseo aleatorio y la campana · Nota 14p"
      caption={<>{N_WALKERS} caminantes parten de cero y dan un paso al azar (±1) en cada tic. El histograma se ensancha como <InlineMath>{'\\sigma=\\sqrt{N_{\\text{pasos}}}'}</InlineMath> — la curva ámbar — y a pesar del azar puro emerge una campana gaussiana <InlineMath>{'e^{-x^2/2\\sigma^2}'}</InlineMath>: la misma que gobierna las fluctuaciones de energía y que con <InlineMath>{'N\\sim10^{23}'}</InlineMath> partículas se vuelve un pico agudo (anchura relativa <InlineMath>{'\\sim10^{-11}'}</InlineMath>).</>}
      controls={
        <>
          <PlayControls playing={playing} onToggle={() => setPlaying(p => !p)} onReset={() => { setSim(walkInit()); setSteps(0) }} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="pasos">{steps}</ChipStat>
            <ChipStat label="σ teoría">{fmt(sigma, 1)}</ChipStat>
            <ChipStat label="σ medido">{fmt(sigmaEmp, 1)}</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel={`Histograma de las posiciones de ${N_WALKERS} caminantes tras ${steps} pasos aleatorios, con la gaussiana teórica superpuesta.`}>
        <line x1="22" y1="168" x2="338" y2="168" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        {[-16, -8, 0, 8, 16].map(v => (
          <g key={v}>
            <line x1={xOfPos(v)} y1="168" x2={xOfPos(v)} y2="173" strokeWidth="1" className="stroke-muted-foreground/40" />
            <text x={xOfPos(v)} y="184" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">{v}</text>
          </g>
        ))}
        {sim.hist.map((c, b) => (
          <rect key={b} x={22 + b * binW} y={168 - (c / maxCount) * 118} width={binW - 0.8} height={(c / maxCount) * 118} rx="1" className="fill-amber-400/80 dark:fill-amber-500/70" />
        ))}
        {gaussPath && <path d={gaussPath} fill="none" strokeWidth="2" className="stroke-amber-700 dark:stroke-amber-300" />}
        <text x="338" y="197" fontSize="8.5" textAnchor="end" className="fill-muted-foreground">posición del caminante</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 5 · EXPANDIR EL GAS: Ω ∝ Vᴺ → S = Nk ln V (Nota 15) — las partículas rebotan
//     en una caja que crece; la entropía se anota en vivo, creciendo como ln V.
// ─────────────────────────────────────────────────────────────────────────────

interface GasParticle { x: number; y: number; vx: number; vy: number }
const gasInit = (): GasParticle[] => Array.from({ length: 22 }, () => ({
  x: Math.random(), y: Math.random(),
  vx: (Math.random() - 0.5) * 0.9, vy: (Math.random() - 0.5) * 0.9,
}))

export function GasEntropyVisual() {
  const reduced = usePrefersReducedMotion()
  const [playing, setPlaying] = useState(!reduced)
  const [vol, setVol] = useState(1)
  const [parts, setParts] = useState<GasParticle[]>(gasInit)

  useRaf(playing, dt => {
    setParts(prev => prev.map(a => {
      let { x, y, vx, vy } = a
      x += vx * dt
      y += vy * dt
      if (x < 0.03) { x = 0.03; vx = Math.abs(vx) }
      if (x > 0.97) { x = 0.97; vx = -Math.abs(vx) }
      if (y < 0.04) { y = 0.04; vy = Math.abs(vy) }
      if (y > 0.96) { y = 0.96; vy = -Math.abs(vy) }
      return { x, y, vx, vy }
    }))
  })

  const boxX = 44, boxY = 34, boxH = 128
  const boxW = 104 * vol
  const S = Math.log(vol)
  const gx = 288, gy = 158, gw = 60, gh = 84

  return (
    <VisualFrame
      title="Expandir el gas: Ω ∝ Vᴺ y la entropía · Nota 15"
      caption={<>Cada partícula multiplica por <InlineMath>{'V'}</InlineMath> sus posiciones accesibles: <InlineMath>{'\\Omega\\propto V^{N}'}</InlineMath>. Por eso la entropía <InlineMath>{'S=k\\ln\\Omega'}</InlineMath> crece solo LOGARÍTMICAMENTE con el volumen: doblar la caja dobla <InlineMath>{'\\Omega'}</InlineMath>, pero a <InlineMath>{'S'}</InlineMath> solo le sube <InlineMath>{'k\\ln 2'}</InlineMath> por partícula. Mueve el pistón y mira <InlineMath>{'\\Delta S=Nk\\ln(V/V_0)'}</InlineMath> anotarse en vivo — el término de volumen del gas ideal del apunte.</>}
      controls={
        <>
          <PlayControls playing={playing} onToggle={() => setPlaying(p => !p)} onReset={() => setVol(1)} />
          <RangeControl label="volumen V/V₀" value={vol} min={1} max={2.4} step={0.05} onChange={setVol} display={`${fmt(vol, 2)}×`} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="ΔS/(Nk)">{fmt(S, 2)}</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel="Partículas rebotando dentro de una caja cuyo ancho crece con el control de volumen; la entropía crece logarítmicamente." className="max-w-md">
        {/* pistón */}
        <rect x={boxX + boxW} y={boxY - 6} width="12" height={boxH + 12} rx="3" className="fill-amber-300/50 stroke-amber-600/80 dark:fill-amber-800/40 dark:stroke-amber-500/60" />
        {[44, 58, 72, 86, 100, 114, 128, 142].map(y => (
          <line key={y} x1={boxX + boxW + 12} y1={y} x2={boxX + boxW + 22} y2={y - 8} strokeWidth="1.1" className="stroke-muted-foreground/40" />
        ))}
        {/* caja */}
        <rect x={boxX} y={boxY} width={boxW} height={boxH} rx="3" fill="none" strokeWidth="2" className="stroke-amber-600 dark:stroke-amber-400" />
        {parts.map((a, i) => (
          <circle key={i} cx={boxX + 8 + a.x * (boxW - 16)} cy={boxY + 8 + a.y * (boxH - 16)} r="3" className="fill-amber-500/90" stroke="none" />
        ))}
        <text x={boxX + boxW / 2} y={boxY + boxH + 16} fontSize="9" textAnchor="middle" className="fill-muted-foreground">V = {fmt(vol, 2)} V₀</text>
        {/* curva S(V) */}
        <line x1={gx} y1={gy} x2={gx + gw + 6} y2={gy} strokeWidth="1.2" className="stroke-muted-foreground/40" />
        <line x1={gx} y1={gy - gh - 8} x2={gx} y2={gy} strokeWidth="1.2" className="stroke-muted-foreground/40" />
        <path d={(() => {
          const pts: string[] = []
          for (let i = 0; i <= 40; i++) {
            const v = 1 + (i / 40) * 1.4
            pts.push(i === 0 ? `M ${gx} ${(gy - (Math.log(v) / Math.log(2.4)) * gh).toFixed(1)}` : `L ${(gx + ((v - 1) / 1.4) * gw).toFixed(1)} ${(gy - (Math.log(v) / Math.log(2.4)) * gh).toFixed(1)}`)
          }
          return pts.join(' ')
        })()} fill="none" strokeWidth="2" className="stroke-amber-600 dark:stroke-amber-400" />
        <circle cx={gx + ((vol - 1) / 1.4) * gw} cy={gy - (Math.log(vol) / Math.log(2.4)) * gh} r="3.2" className="fill-amber-600 dark:fill-amber-300" stroke="none" />
        <text x={gx - 4} y={gy - gh - 12} fontSize="8.5" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">S(V)</text>
        <text x={gx + gw / 2} y={gy + 14} fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">crece como ln V</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 6 · EL ENSEMBLE: PROMEDIO TEMPORAL = PROMEDIO DEL CONJUNTO (Notas 16 y 32) —
//     36 copias del sistema recorren la órbita; el promedio del ensemble
//     coincide con el promedio temporal de UNA copia (hipótesis ergódica).
// ─────────────────────────────────────────────────────────────────────────────

interface TraceState { sum: number; n: number; hist: number[] }
const traceInit = (): TraceState => ({ sum: 0, n: 0, hist: [] })

export function EnsembleVisual() {
  const reduced = usePrefersReducedMotion()
  const [playing, setPlaying] = useState(!reduced)
  const [t, setT] = useState(0)
  const [trace, setTrace] = useState<TraceState>(traceInit)
  const w = 1.1
  const cx = 128, cy = 92, rx = 86, ry = 48
  const N_COPY = 36
  const sysPhase = 0.4

  useRaf(playing, (_dt, total) => {
    setT(total)
    const a = Math.sin(w * total) ** 2
    setTrace(prev => {
      const sum = prev.sum + a
      const n = prev.n + 1
      const hist = n % 2 === 0 ? [...prev.hist, sum / n].slice(-220) : prev.hist
      return { sum, n, hist }
    })
  })

  const avgT = trace.n > 0 ? trace.sum / trace.n : 0
  const ensMean = 0.5

  return (
    <VisualFrame
      title="El ensemble: promedio temporal = promedio del conjunto · Notas 16 y 32"
      caption={<>El ensemble son muchas COPIAS idénticas del sistema (puntos ámbar) partiendo de microestados distintos con la misma energía. El promedio instantáneo sobre el conjunto (<InlineMath>{'\\langle A\\rangle_{\\text{ens}}'}</InlineMath>, línea punteada, con <InlineMath>{'A=p^2/2m'}</InlineMath>) vale <InlineMath>{'E/2'}</InlineMath> a cada instante, mientras el promedio temporal de UNA copia (el punto grande) converge al mismo valor: la hipótesis ergódica que permite reemplazar promedios en el tiempo por promedios de ensemble. En la Nota 32, la matriz densidad <InlineMath>{'\\hat\\rho'}</InlineMath> es este mismo ensemble visto como objeto cuántico.</>}
      controls={
        <>
          <PlayControls playing={playing} onToggle={() => setPlaying(p => !p)} onReset={() => { setT(0); setTrace(traceInit()) }} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="⟨A⟩ ensemble">{fmt(ensMean, 3)} E</ChipStat>
            <ChipStat label="promedio temporal">{fmt(avgT, 3)} E</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel="Treinta y seis copias de un sistema recorriendo una órbita elíptica en el espacio de fases; el promedio temporal de la copia destacada converge al promedio del conjunto.">
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" strokeWidth="1.4" strokeDasharray="5 4" className="stroke-muted-foreground/50" />
        <text x={cx - rx} y={cy - ry - 8} fontSize="9" className="fill-muted-foreground">órbita E = const.</text>
        {Array.from({ length: N_COPY }, (_, i) => {
          const th = (i / N_COPY) * Math.PI * 2 + w * t
          return <circle key={i} cx={cx + rx * Math.cos(th)} cy={cy + ry * Math.sin(th)} r="2.4" className="fill-amber-500/80 dark:fill-amber-400/80" stroke="none" />
        })}
        {(() => {
          const th = sysPhase + w * t
          const x = cx + rx * Math.cos(th)
          const y = cy + ry * Math.sin(th)
          return (
            <g>
              <circle cx={x} cy={y} r="5.5" className="fill-amber-600 dark:fill-amber-300" stroke="none" />
              <circle cx={x} cy={y} r="9" fill="none" strokeWidth="1.4" className="stroke-amber-600/70 dark:stroke-amber-300/70" />
            </g>
          )
        })()}
        {/* traza real de convergencia del promedio temporal */}
        <line x1="262" y1="150" x2="346" y2="150" strokeWidth="1.2" className="stroke-muted-foreground/40" />
        <line x1="262" y1="34" x2="262" y2="150" strokeWidth="1.2" className="stroke-muted-foreground/40" />
        <line x1="262" y1={150 - ensMean * 100} x2="346" y2={150 - ensMean * 100} strokeWidth="1.4" strokeDasharray="4 3" className="stroke-muted-foreground/60" />
        <text x="258" y={150 - ensMean * 100 + 3} fontSize="8" textAnchor="end" className="fill-muted-foreground">E/2</text>
        <path d={(() => {
          const h = trace.hist
          if (h.length < 2) return ''
          return h.map((v, i) => `${i === 0 ? 'M' : 'L'} ${(262 + (i / 219) * 84).toFixed(1)} ${Math.max(34, Math.min(150, 150 - v * 100)).toFixed(1)}`).join(' ')
        })()} fill="none" strokeWidth="1.8" className="stroke-amber-600 dark:stroke-amber-300" />
        <text x="304" y="166" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">Ā(t): el promedio temporal</text>
        <text x="304" y="177" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">converge al valor del ensemble</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 7 · SISTEMA + RESERVORIO: CÓMO NACE e^(−βE) (Nota 17) — Monte Carlo: el
//     sistema pequeño cambia cuantos de energía con el baño; el histograma de
//     su energía converge a la canónica P(E) ∝ e^(−E/kT).
// ─────────────────────────────────────────────────────────────────────────────

const BATH_QMAX = 12

interface BathState { q: number; counts: number[] }
const bathInit = (): BathState => ({ q: 2, counts: Array(BATH_QMAX + 1).fill(0) })

export function BathVisual() {
  const reduced = usePrefersReducedMotion()
  const [playing, setPlaying] = useState(!reduced)
  const [kT, setKT] = useState(1.2)
  const [gen, setGen] = useState(0)
  const [sim, setSim] = useState<BathState>(bathInit)

  useTicker(playing, 90, () => {
    setSim(prev => {
      const dq = Math.random() < 0.5 ? 1 : -1
      const q2 = prev.q + dq
      const q = q2 >= 0 && q2 <= BATH_QMAX && (dq <= 0 || Math.random() < Math.exp(-dq / kT)) ? q2 : prev.q
      const counts = [...prev.counts]
      counts[q]++
      return { q, counts }
    })
    setGen(g => g + 1)
  })

  const s = sim
  const theory = Array.from({ length: BATH_QMAX + 1 }, (_, e) => Math.exp(-e / kT))
  const Z = theory.reduce((a, b) => a + b, 0)
  const theoryMean = theory.reduce((acc, w, e) => acc + w * e, 0) / Z
  const total = Math.max(1, s.counts.reduce((a, b) => a + b, 0))
  const mcMean = s.counts.reduce((acc, c, e) => acc + c * e, 0) / total
  const maxC = Math.max(4, ...s.counts, ...theory.map(w => (w / Z) * total))

  return (
    <VisualFrame
      title="Sistema + reservorio: cómo nace e^(−βE) · Nota 17"
      caption={<>El sistema pequeño (la escalera de niveles, a la izquierda) intercambia cuantos de energía con el reservorio (el bloque grande). Cada propuesta ±1 cuanto se acepta con la regla de Metropolis <InlineMath>{'\\min(1,\\,e^{-\\Delta E/kT})'}</InlineMath> — el baño grande impone su temperatura. El histograma medido (barras ámbar) converge a la distribución canónica <InlineMath>{'P(E)\\propto e^{-E/kT}'}</InlineMath> (contorno): el ensemble canónico ES «sistema pequeño + reservorio grande». Sube <InlineMath>{'T'}</InlineMath> y mira cómo se aplana la exponencial.</>}
      controls={
        <>
          <PlayControls playing={playing} onToggle={() => setPlaying(p => !p)} onReset={() => { setSim(bathInit()); setGen(0) }} />
          <RangeControl label="temperatura del baño" value={kT} min={0.25} max={5} step={0.05} onChange={setKT} display={`kT=${fmt(kT, 2)} ε`} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="⟨E⟩ simulado">{fmt(mcMean, 2)} ε</ChipStat>
            <ChipStat label="⟨E⟩ teoría">{fmt(theoryMean, 2)} ε</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel="Un sistema con trece niveles de energía intercambia cuantos con un reservorio; su histograma de energía converge a la distribución exponencial de Boltzmann.">
        {Array.from({ length: BATH_QMAX + 1 }, (_, e) => {
          const y = 152 - e * 10.5
          const h = (s.counts[e] / maxC) * 88
          const th = ((theory[e] / Z) * total / maxC) * 88
          return (
            <g key={e}>
              <line x1="24" y1={y} x2="52" y2={y} strokeWidth="1.6" className={s.q === e ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-muted-foreground/40'} />
              <rect x="56" y={y - 3} width={Math.max(1.2, h)} height="6.5" rx="1.2" className="fill-amber-400/75 dark:fill-amber-500/70" />
              <rect x="56" y={y - 3} width={Math.max(1.2, th)} height="6.5" rx="1.2" fill="none" strokeWidth="1.1" className="stroke-amber-700/90 dark:stroke-amber-300/90" />
            </g>
          )
        })}
        <rect x="178" y="30" width="166" height="122" rx="6" className="fill-amber-200/40 dark:fill-amber-900/25" strokeWidth="0" />
        <rect x="178" y="30" width="166" height="122" rx="6" fill="none" strokeWidth="1.8" className="stroke-amber-500/70" />
        {Array.from({ length: 48 }, (_, i) => {
          const gx = 190 + (i % 11) * 14
          const gy = 42 + Math.floor(i / 11) * 27
          const jx = Math.sin(gen * 0.35 + i * 1.7) * 3
          const jy = Math.cos(gen * 0.42 + i * 2.3) * 3
          return <circle key={i} cx={gx + jx} cy={gy + jy} r="2.1" className="fill-amber-500/60 dark:fill-amber-400/55" stroke="none" />
        })}
        <text x="261" y="122" fontSize="10" textAnchor="middle" fontWeight="700" className="fill-amber-800 dark:fill-amber-200">reservorio · T fija</text>
        <path d="M 62 66 L 176 66 M 170 61 L 178 66 L 170 71" strokeWidth="1.8" fill="none" className="stroke-amber-600 dark:stroke-amber-400" />
        <path d="M 176 84 L 62 84 M 68 79 L 60 84 L 68 89" strokeWidth="1.8" fill="none" className="stroke-amber-600 dark:stroke-amber-400" />
        <text x="119" y="58" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">cuantos de energía</text>
        <text x="56" y="182" fontSize="8.5" className="fill-muted-foreground">histograma MC (barras) vs e^(−E/kT) (contorno)</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 8 · MB · BE · FD: TRES MANERAS DE CONTAR (Notas 18, 19, 21 y 23) — suelta
//     partículas en dos niveles y mira qué cuenta cada estadística.
// ─────────────────────────────────────────────────────────────────────────────

type StatKind = 'mb' | 'be' | 'fd'

export function ThreeStatsVisual() {
  const [kind, setKind] = useState<StatKind>('mb')
  const [mb, setMb] = useState<[number, number]>([3, 1])
  const [be, setBe] = useState<[number, number]>([2, 2])
  const [fd, setFd] = useState<[number, number, number, number]>([1, 1, 1, 1])
  const [pauliFlash, setPauliFlash] = useState(false)

  const fact = (n: number) => [1, 1, 2, 6, 24][n] ?? n
  const cBin = (n: number, k: number) => fact(n) / (fact(k) * fact(n - k))
  const levels = 2
  const N = kind === 'fd' ? fd.reduce((a, b) => a + b, 0) : kind === 'mb' ? mb[0] + mb[1] : be[0] + be[1]

  const info = (() => {
    if (kind === 'mb') return { omega: Math.pow(levels, N), formula: 'Ω = r^N', detail: `${levels}^${N} = ${Math.pow(levels, N)}` }
    if (kind === 'be') return { omega: cBin(N + levels - 1, N), formula: 'Ω = C(N+M−1, N)', detail: `C(${N + levels - 1},${N}) = ${cBin(N + levels - 1, N)}` }
    if (N > 4) return { omega: 0, formula: 'Ω = C(M, N)', detail: 'imposible (Pauli)' }
    return { omega: cBin(4, N), formula: 'Ω = C(M, N)', detail: `C(4,${N}) = ${cBin(4, N)}` }
  })()

  const addParticle = (lvl: 1 | 2, cell?: 0 | 1) => {
    setPauliFlash(false)
    if (kind === 'mb') setMb(l => (lvl === 1 ? (l[0] < 4 ? [l[0] + 1, l[1]] : l) : (l[1] < 4 ? [l[0], l[1] + 1] : l)))
    else if (kind === 'be') setBe(l => (lvl === 1 ? (l[0] + l[1] < 4 ? [l[0] + 1, l[1]] : l) : (l[0] + l[1] < 4 ? [l[0], l[1] + 1] : l)))
    else {
      const idx = (lvl - 1) * 2 + (cell ?? 0)
      setFd(l => {
        if (l[idx] >= 1) { setPauliFlash(true); return l }
        const c = [...l] as typeof l
        c[idx] = 1
        return c
      })
    }
  }
  const removeParticle = (lvl: 1 | 2, cell?: 0 | 1) => {
    setPauliFlash(false)
    if (kind === 'mb') setMb(l => (lvl === 1 ? [Math.max(0, l[0] - 1), l[1]] : [l[0], Math.max(0, l[1] - 1)]))
    else if (kind === 'be') setBe(l => (lvl === 1 ? [Math.max(0, l[0] - 1), l[1]] : [l[0], Math.max(0, l[1] - 1)]))
    else {
      const idx = (lvl - 1) * 2 + (cell ?? 0)
      setFd(l => {
        if (l[idx] <= 0) return l
        const c = [...l] as typeof l
        c[idx] = 0
        return c
      })
    }
  }
  const reset = () => { setMb([3, 1]); setBe([2, 2]); setFd([1, 1, 1, 1]); setPauliFlash(false) }

  const yLevel = (lvl: 1 | 2) => (lvl === 1 ? 148 : 62)
  const dots = (lvl: 1 | 2) => {
    if (kind === 'mb') return Array.from({ length: mb[lvl - 1] }, (_, i) => ({ key: `${lvl}-${i}`, x: 78 + i * 26, label: PARTICLES[i] }))
    if (kind === 'be') return Array.from({ length: be[lvl - 1] }, (_, i) => ({ key: `${lvl}-${i}`, x: 78 + i * 26, label: '' }))
    return []
  }

  const TABS: { id: StatKind; label: string; name: string }[] = [
    { id: 'mb', label: 'MB', name: 'Maxwell–Boltzmann · distinguibles' },
    { id: 'be', label: 'BE', name: 'Bose–Einstein · bosones idénticos' },
    { id: 'fd', label: 'FD', name: 'Fermi–Dirac · fermiones (Pauli)' },
  ]

  return (
    <VisualFrame
      title="MB · BE · FD: tres maneras de contar · Notas 18, 19, 21 y 23"
      caption={<>La MISMA escena — partículas en niveles de energía — contada de tres maneras. <strong>MB</strong>: partículas distinguibles (etiquetadas <InlineMath>{'a,b,c,d'}</InlineMath>); cada asignación es un microestado distinto → <InlineMath>{'\\Omega=r^N'}</InlineMath>. <strong>BE</strong>: bosones idénticos; solo importa cuántos hay por nivel → repartos <InlineMath>{'\\Omega=\\binom{N+M-1}{N}'}</InlineMath> (pueden amontonarse). <strong>FD</strong>: fermiones idénticos en celdas de espín ↑↓, máximo UNO por celda → <InlineMath>{'\\Omega=\\binom{M}{N}'}</InlineMath>. Clic en un nivel (o celda) para añadir; ⇧+clic para quitar.</>}
      controls={
        <>
          <div className="flex overflow-hidden rounded-lg border border-amber-300/70 dark:border-amber-800/50" role="tablist" aria-label="Elegir estadística">
            {TABS.map(tb => (
              <button key={tb.id} type="button" role="tab" aria-selected={kind === tb.id}
                onClick={() => setKind(tb.id)}
                className={cn('px-3 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60',
                  kind === tb.id ? 'bg-amber-500 text-white' : 'bg-background text-muted-foreground hover:bg-amber-50 dark:hover:bg-amber-950/40')}>
                {tb.label}
              </button>
            ))}
          </div>
          <ControlButton label="Reiniciar el montaje" onClick={reset}><RotateCcw className="h-3.5 w-3.5" aria-hidden /></ControlButton>
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="N">{N}</ChipStat>
            <ChipStat label={info.formula}>{info.detail}</ChipStat>
          </span>
        </>
      }
      footer={
        <p className={cn('rounded-lg px-2.5 py-1.5 text-[11.5px] leading-4 transition-colors',
          pauliFlash ? 'bg-rose-100 font-semibold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300' : 'text-muted-foreground')}>
          {kind === 'mb' && 'MB: las etiquetas a, b, c, d hacen que cada reparto sea un microestado distinto — la misma convención de la tabla de la Nota 14.'}
          {kind === 'be' && 'BE: los bosones son intercambiables; «tres en ε₁ y uno en ε₂» es UN solo reparto — por eso Ω es menor que en MB.'}
          {kind === 'fd' && (pauliFlash
            ? '¡Principio de exclusión! Esa celda ya tiene su fermión: no cabe otro con el mismo nivel y el mismo espín.'
            : 'FD: cada celda (nivel × espín) admite un solo fermión. Con 4 celdas y N=4 la única opción es llenarlas todas: Ω = 1.')}
        </p>
      }
    >
      <VisualCanvas ariaLabel="Dos niveles de energía donde se sueltan partículas según la estadística elegida: distinguibles, bosones o fermiones.">
        <line x1="40" y1={yLevel(2)} x2="330" y2={yLevel(2)} strokeWidth="2" className="stroke-amber-500" strokeLinecap="round" />
        <line x1="40" y1={yLevel(1)} x2="330" y2={yLevel(1)} strokeWidth="2" className="stroke-amber-500" strokeLinecap="round" />
        <text x="36" y={yLevel(2) - 6} fontSize="11.5" fontStyle="italic" textAnchor="end" className="fill-amber-700 dark:fill-amber-300">ε₂</text>
        <text x="36" y={yLevel(1) - 6} fontSize="11.5" fontStyle="italic" textAnchor="end" className="fill-amber-700 dark:fill-amber-300">ε₁</text>

        {/* zonas clicables por nivel (MB y BE) */}
        {kind !== 'fd' && ([1, 2] as const).map(lvl => (
          <rect key={lvl} x="40" y={yLevel(lvl) - 44} width="290" height="52" fill="transparent" className="cursor-pointer"
            onClick={e => { if (e.shiftKey) removeParticle(lvl); else addParticle(lvl) }}
            tabIndex={0} role="button" aria-label={`Nivel ${lvl}: clic para añadir, shift más clic para quitar`}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); addParticle(lvl) } }} />
        ))}

        {kind !== 'fd' && ([1, 2] as const).map(lvl => (
          <g key={lvl} style={{ pointerEvents: 'none' }}>
            {dots(lvl).map(d => (
              <g key={d.key}>
                <circle cx={d.x} cy={yLevel(lvl) - 12} r="10" className="fill-amber-500" stroke="none" opacity="0.92" />
                {d.label && <text x={d.x} y={yLevel(lvl) - 8.5} fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#fff">{d.label}</text>}
              </g>
            ))}
            {dots(lvl).length === 0 && (
              <text x={185 - 40 + (lvl - 1) * 80} y={yLevel(lvl) - 8} fontSize="9.5" textAnchor="middle" className="fill-muted-foreground/60">— vacío —</text>
            )}
          </g>
        ))}

        {kind === 'fd' && ([1, 2] as const).map(lvl => (
          <g key={lvl}>
            {([0, 1] as const).map(cell => {
              const idx = (lvl - 1) * 2 + cell
              const filled = fd[idx] === 1
              const x = 120 + cell * 88
              const arrow = cell === 0 ? '↑' : '↓'
              return (
                <g key={cell} onClick={e => { if (e.shiftKey) removeParticle(lvl, cell); else addParticle(lvl, cell) }} className="cursor-pointer">
                  <rect x={x - 20} y={yLevel(lvl) - 32} width="40" height="30" rx="4" strokeWidth="1.5"
                    className={cn('transition-colors', filled ? 'fill-amber-200/70 stroke-amber-500' : 'fill-transparent stroke-muted-foreground/40 dark:stroke-muted-foreground/50')}
                    strokeDasharray={filled ? undefined : '3 3'} />
                  <text x={x - 8} y={yLevel(lvl) - 20} fontSize="12" fontWeight="700" textAnchor="middle" className={filled ? 'fill-amber-700 dark:fill-amber-300' : 'fill-muted-foreground/40'}>{arrow}</text>
                  {filled && <circle cx={x + 8} cy={yLevel(lvl) - 14} r="6.5" className="fill-amber-500" stroke="none" />}
                </g>
              )
            })}
          </g>
        ))}

        <text x="185" y="26" fontSize="9.5" textAnchor="middle" className="fill-muted-foreground">
          {kind === 'fd' ? 'celdas de espín (↑ ↓) · máximo 1 fermión por celda' : 'clic: añadir · ⇧+clic: quitar'}
        </text>
        <text x="185" y="190" fontSize="9" textAnchor="middle" className="fill-muted-foreground">{TABS.find(t => t.id === kind)?.name}</text>
      </VisualCanvas>
    </VisualFrame>
  )
}
