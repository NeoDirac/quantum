'use client'

// ════════════════════════════════════════════════════════════════════════════
// SM VISUALS · BLOQUE 2 — APLICACIONES (Notas 18a–32)
// ════════════════════════════════════════════════════════════════════════════
//   9  · El factor de Boltzmann y la función de partición Z …… (Notas 18a y 18p)
//   10 · El espectro del cuerpo negro (Planck · Wien · Stefan) … (Nota 22)
//   11 · El sólido que vibra: Einstein vs Debye ……………………… (Notas 20 y 24)
//   12 · El mar de Fermi: el escalón que se difumina ……………… (Notas 26 y 27)
//   13 · Espines en el campo: de Curie a la saturación …………… (Nota 28)
//   14 · La condensación de Bose–Einstein …………………………… (Notas 29, 30, 30p y 31)
//   15 · Las distribuciones ⟨n(ε)⟩: MB vs BE vs FD ……………… (Nota 25)
// Toda la física es la estándar de estas notas; las curvas se calculan en
// vivo con las fórmulas exactas de cada modelo.

import { useState } from 'react'
import { Pause, Play, RotateCcw, Thermometer } from 'lucide-react'
import { InlineMath } from 'react-katex'
import { cn } from '@/lib/utils'
import {
  ChipStat, ControlButton, PlayControls, RangeControl, VisualCanvas, VisualFrame,
  fmt, usePrefersReducedMotion, useRaf, useTicker,
} from './shared'

// ─────────────────────────────────────────────────────────────────────────────
// 9 · EL FACTOR DE BOLTZMANN Y LA FUNCIÓN DE PARTICIÓN Z (Notas 18a y 18p)
// ─────────────────────────────────────────────────────────────────────────────

const BZ_LEVELS = 7

export function BoltzmannZVisual() {
  const [kT, setKT] = useState(1.0)
  const weights = Array.from({ length: BZ_LEVELS }, (_, e) => Math.exp(-e / kT))
  const Z = weights.reduce((a, b) => a + b, 0)
  const probs = weights.map(w => w / Z)
  const meanE = probs.reduce((a, p, e) => a + p * e, 0)
  const F = -kT * Math.log(Z)
  const maxP = Math.max(...probs)

  return (
    <VisualFrame
      title="El factor de Boltzmann y la función de partición Z · Notas 18a y 18p"
      caption={<>Siete niveles equiespaciados <InlineMath>{'\\varepsilon_j=j\\,\\varepsilon'}</InlineMath>. A temperatura <InlineMath>{'T'}</InlineMath>, el peso de cada nivel es el factor de Boltzmann <InlineMath>{'e^{-\\beta\\varepsilon_j}'}</InlineMath> (las barras) y <InlineMath>{'Z=\\sum_j e^{-\\beta\\varepsilon_j}'}</InlineMath> es la llave maestra: normaliza las probabilidades <InlineMath>{'P_j=e^{-\\beta\\varepsilon_j}/Z'}</InlineMath>, entrega la energía media <InlineMath>{'\\langle E\\rangle'}</InlineMath> y la energía libre <InlineMath>{'F=-kT\\ln Z'}</InlineMath>. Sube <InlineMath>{'T'}</InlineMath>: la exponencial se aplana y la población invade los niveles altos.</>}
      controls={
        <>
          <RangeControl label="temperatura" value={kT} min={0.15} max={5} step={0.05} onChange={setKT} display={`kT=${fmt(kT, 2)} ε`} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="Z">{fmt(Z, 3)}</ChipStat>
            <ChipStat label="⟨E⟩">{fmt(meanE, 2)} ε</ChipStat>
            <ChipStat label="F">−{fmt(-F, 2)} k·ε</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel={`Escalera de siete niveles de energía con barras de ocupación proporcionales al factor de Boltzmann con k T igual a ${fmt(kT, 2)} épsilon.`}>
        {Array.from({ length: BZ_LEVELS }, (_, e) => {
          const y = 154 - e * 19
          const h = (probs[e] / maxP) * 96
          return (
            <g key={e}>
              <line x1="30" y1={y} x2="58" y2={y} strokeWidth="2" className="stroke-amber-500" strokeLinecap="round" />
              <text x="26" y={y + 3} fontSize="8.5" textAnchor="end" fontStyle="italic" className="fill-muted-foreground">ε{e}</text>
              <rect x="66" y={y - 8} width={Math.max(2, (probs[e] / maxP) * 120)} height="16" rx="3" className="fill-amber-400/80 dark:fill-amber-500/70" style={{ transition: 'all 350ms ease-out' }} />
              <text x={72 + Math.max(2, (probs[e] / maxP) * 120)} y={y + 3} fontSize="8.5" className="fill-muted-foreground">{fmt(probs[e] * 100, 1)}%</text>
            </g>
          )
        })}
        {/* curva P(E) */}
        <path d={(() => {
          const pts: string[] = []
          for (let i = 0; i <= 44; i++) {
            const E = (i / 44) * 6
            const x = 218 + (E / 6) * 118
            const p = Math.exp(-E / kT) / Z
            const y = 154 - (p / probs[0]) * 96
            pts.push(i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : `L ${x.toFixed(1)} ${y.toFixed(1)}`)
          }
          return pts.join(' ')
        })()} fill="none" strokeWidth="2" className="stroke-amber-700 dark:stroke-amber-300" />
        <line x1="218" y1="158" x2="344" y2="158" strokeWidth="1.2" className="stroke-muted-foreground/40" />
        <line x1="218" y1="40" x2="218" y2="158" strokeWidth="1.2" className="stroke-muted-foreground/40" />
        <text x="344" y="170" fontSize="9" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">E</text>
        <text x="214" y="36" fontSize="9" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">P(E)</text>
        <text x="281" y="186" fontSize="9" textAnchor="middle" className="fill-muted-foreground">{'P(E) ∝ e^(−βE): energías altas, exponencialmente menos probables'}</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 10 · EL ESPECTRO DEL CUERPO NEGRO (Nota 22) — la curva de Planck en vivo:
//      Wien desplaza el máximo y Stefan–Boltzmann cuadruplica el área con 2T.
// ─────────────────────────────────────────────────────────────────────────────

const C2 = 1.4388e7            // hc/k en nm·K
const WIEN = 2.8977e6          // nm·K
const LAMBDA_MIN = 100, LAMBDA_MAX = 2500

function blackbodyRGB(T: number): string {
  const t = T / 100
  const cl = (v: number) => Math.max(0, Math.min(255, v))
  let r: number, g: number, b: number
  if (t <= 66) r = 255
  else r = cl(329.698727446 * Math.pow(t - 60, -0.1332047592))
  if (t <= 66) g = cl(99.4708025861 * Math.log(t) - 161.1195681661)
  else g = cl(288.1221695283 * Math.pow(t - 60, -0.0755148492))
  if (t >= 66) b = 255
  else if (t <= 19) b = 0
  else b = cl(138.5177312231 * Math.log(t - 10) - 305.0447927307)
  return `rgb(${r.toFixed(0)},${g.toFixed(0)},${b.toFixed(0)})`
}

function planckPath(T: number, norm: number): string {
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const lam = LAMBDA_MIN + (i / 90) * (LAMBDA_MAX - LAMBDA_MIN)
    const B = (1 / Math.pow(lam, 5)) / (Math.exp(C2 / (lam * T)) - 1)
    const x = 24 + ((lam - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN)) * 320
    pts.push(i === 0 ? `M ${x.toFixed(1)} ${(170 - B * norm * 124).toFixed(1)}` : `L ${x.toFixed(1)} ${(170 - B * norm * 124).toFixed(1)}`)
  }
  return pts.join(' ')
}

export function BlackbodyVisual() {
  const reduced = usePrefersReducedMotion()
  const [T, setT] = useState(5800)
  const [sweep, setSweep] = useState(false)
  useRaf(sweep, dt => setT(t => {
    const nt = t + dt * 1400
    return nt > 9000 ? 1000 : nt
  }))

  const lamMax = WIEN / T
  const normAt = (lam: number) => (1 / Math.pow(lam, 5)) / (Math.exp(C2 / (lam * T)) - 1)
  const peakB = normAt(lamMax)
  const visible = { from: 380, to: 740 }

  return (
    <VisualFrame
      title="El espectro del cuerpo negro · Nota 22"
      caption={<>La curva de Planck <InlineMath>{'\\rho(\\lambda)\\propto\\lambda^{-5}/\\left(e^{hc/\\lambda kT}-1\\right)'}</InlineMath> en vivo. Sube la temperatura: el máximo se corre hacia el azul (Wien, <InlineMath>{'\\lambda_{\\max}T=2{,}898\\times10^{-3}'}</InlineMath> m·K) y el área crece como <InlineMath>{'T^4'}</InlineMath> (Stefan–Boltzmann) — por eso el filamento pasa de rojo profundo a blanco. La franja arcoíris es la ventana visible: con <InlineMath>{'T=5800'}</InlineMath> K el máximo cae justo en el verde, el color del Sol.</>}
      controls={
        <>
          <ControlButton label={sweep ? 'Detener el barrido de temperatura' : 'Barrer la temperatura de 1000 a 9000 K'} onClick={() => setSweep(s => !s)} active={sweep}>
            {sweep ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
          </ControlButton>
          <ControlButton label="Volver a la temperatura del Sol (5800 K)" onClick={() => { setSweep(false); setT(5800) }}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          </ControlButton>
          <RangeControl label="temperatura" value={T} min={1000} max={9000} step={25} onChange={v => { setSweep(false); setT(v) }} display={`${T} K`} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="λ máx">{fmt(lamMax, 0)} nm</ChipStat>
            <ChipStat label="área ∝ T⁴">{fmt(Math.pow(T / 5800, 4), 1)}× Sol</ChipStat>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200/60 bg-background/80 px-2.5 py-1" title="Color de un cuerpo caliente a esa temperatura">
              <span className="h-3.5 w-3.5 rounded-full border border-border" style={{ backgroundColor: blackbodyRGB(T) }} aria-hidden />
              <Thermometer className="h-3 w-3 text-amber-600 dark:text-amber-400" aria-hidden />
            </span>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel={`Curva de Planck del cuerpo negro a ${T} kelvin, con el máximo en ${fmt(lamMax, 0)} nanómetros marcado y la franja del espectro visible de 380 a 740 nanómetros.`}>
        {/* franja visible */}
        <rect x={24 + ((visible.from - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN)) * 320} y="170" width={((visible.to - visible.from) / (LAMBDA_MAX - LAMBDA_MIN)) * 320} height="12" fill="url(#qn-rainbow)" opacity="0.85" />
        <defs>
          <linearGradient id="qn-rainbow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="25%" stopColor="#2563eb" />
            <stop offset="45%" stopColor="#10b981" />
            <stop offset="65%" stopColor="#eab308" />
            <stop offset="85%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
        </defs>
        {/* ejes */}
        <line x1="24" y1="170" x2="344" y2="170" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <line x1="24" y1="30" x2="24" y2="170" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <text x="22" y="26" fontSize="9" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">ρ(λ)</text>
        {[500, 1000, 1500, 2000, 2500].map(l => (
          <text key={l} x={24 + ((l - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN)) * 320} y="194" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">{l}</text>
        ))}
        <text x="344" y="194" fontSize="8.5" textAnchor="end" className="fill-muted-foreground">λ (nm)</text>
        {/* curvas fantasma */}
        <path d={(() => {
          const pts: string[] = []
          for (let i = 0; i <= 90; i++) {
            const lam = LAMBDA_MIN + (i / 90) * (LAMBDA_MAX - LAMBDA_MIN)
            const B = (1 / Math.pow(lam, 5)) / (Math.exp(C2 / (lam * 5800)) - 1)
            const Bp = (1 / Math.pow(WIEN / 5800, 5)) / (Math.exp(C2 / ((WIEN / 5800) * 5800)) - 1)
            const x = 24 + ((lam - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN)) * 320
            pts.push(i === 0 ? `M ${x.toFixed(1)} ${(170 - (B / Bp) * 124 * 0.55).toFixed(1)}` : `L ${x.toFixed(1)} ${(170 - (B / Bp) * 124 * 0.55).toFixed(1)}`)
          }
          return pts.join(' ')
        })()} fill="none" strokeWidth="1.3" strokeDasharray="4 3" className="stroke-muted-foreground/50" />
        {/* curva actual */}
        <path d={planckPath(T, 1 / peakB)} fill="none" strokeWidth="2.6" className="stroke-amber-600 dark:stroke-amber-400" strokeLinecap="round" />
        {/* marcador de Wien */}
        <line x1={24 + ((lamMax - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN)) * 320} y1="170" x2={24 + ((lamMax - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN)) * 320} y2="46" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-amber-700/70 dark:stroke-amber-300/70" />
        <circle cx={24 + ((lamMax - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN)) * 320} cy={46} r="3.4" className="fill-amber-600 dark:fill-amber-300" stroke="none" />
        <text x={Math.min(320, 28 + ((lamMax - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN)) * 320)} y="40" fontSize="8.5" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300">máx. (Wien)</text>
        <text x={24 + ((visible.from + visible.to) / 2 - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN) * 320} y="164" fontSize="7.5" textAnchor="middle" fill="#fff" fontWeight="700">visible</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 11 · EL SÓLIDO QUE VIBRA: EINSTEIN vs DEBYE (Notas 20 y 24)
// ─────────────────────────────────────────────────────────────────────────────

function einsteinCV(x: number): number {  // x = Θ/T, devuelve C/3Nk
  if (x < 1e-6) return 1
  if (x > 60) return x * x * Math.exp(-x)
  const ex = Math.exp(x)
  return (x * x * ex) / ((ex - 1) * (ex - 1))
}
/** Debye: C/3Nk = (3/x³)·∫₀^x t⁴eᵗ/(eᵗ−1)²dt con x = Θ/T (Simpson compuesto). */
function debyeCV(x: number): number {
  if (x < 1e-6) return 1
  const f = (t: number) => {
    if (t <= 0) return 0
    if (t > 26) return 0                 // t⁴e^{−t} ya es despreciable
    const et = Math.exp(t)
    return (t ** 4 * et) / ((et - 1) * (et - 1))
  }
  const n = 60
  let s = 0
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * x
    const w = i === 0 || i === n ? 1 : i % 2 === 1 ? 4 : 2
    s += w * f(t)
  }
  return (3 / x ** 3) * ((s * x) / (3 * n))
}

/** Fases base de la red (deterministas): la distribución es la misma siempre. */
const LATTICE_PHASES = Array.from({ length: 20 }, (_, i) => (i * 2.399) % 6.28)

export function SolidCVVisual() {
  const reduced = usePrefersReducedMotion()
  const [mode, setMode] = useState<'einstein' | 'debye'>('einstein')
  const [tFrac, setTFrac] = useState(0.35)      // T/Θ
  const [t, setT] = useState(0)
  const animate = !reduced
  useRaf(animate, dt => setT(x => x + dt))

  // la frecuencia depende del modelo activo: Einstein: todos con la MISMA ω
  // (fase distinta) · Debye: un espectro de ω hasta ω_D (modos del sólido)
  const wOf = (i: number) => (mode === 'einstein' ? 4.2 : 1.1 + (i % 5) * 0.62 + Math.floor(i / 5) * 0.38)

  const cvE = einsteinCV(1 / tFrac)
  const cvD = debyeCV(1 / tFrac)
  const amp = animate ? 0.9 + 3.4 * Math.sqrt(mode === 'einstein' ? cvE : cvD) : 0

  return (
    <VisualFrame
      title="El sólido que vibra: Einstein vs Debye · Notas 20 y 24"
      caption={<>Los átomos del sólido son osciladores: en Einstein todos vibran con la MISMA frecuencia; en Debye hay un espectro de modos hasta <InlineMath>{'\\omega_D'}</InlineMath> (por eso los átomos vibran a ritmos distintos). Abajo, la capacidad calorífica <InlineMath>{'C_V/3Nk'}</InlineMath>: ambos modelos saturan en <InlineMath>{'3Nk'}</InlineMath> (Dulong–Petit), pero a baja temperatura Einstein se congela exponencialmente mientras Debye predice la ley <InlineMath>{'T^3'}</InlineMath> que mide el experimento — el dato que cierra la Nota 24.</>}
      controls={
        <>
          <div className="flex overflow-hidden rounded-lg border border-amber-300/70 dark:border-amber-800/50" role="tablist" aria-label="Elegir modelo">
            {(['einstein', 'debye'] as const).map(m => (
              <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => setMode(m)}
                className={cn('px-3 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60',
                  mode === m ? 'bg-amber-500 text-white' : 'bg-background text-muted-foreground hover:bg-amber-50 dark:hover:bg-amber-950/40')}>
                {m === 'einstein' ? 'Einstein' : 'Debye'}
              </button>
            ))}
          </div>
          <RangeControl label="temperatura" value={tFrac} min={0.03} max={1.4} step={0.01} onChange={setTFrac} display={`T=${fmt(tFrac, 2)} Θ`} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="C Einstein">{fmt(cvE, 3)}·3Nk</ChipStat>
            <ChipStat label="C Debye">{fmt(cvD, 3)}·3Nk</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel={`Red de átomos vibrando según el modelo de ${mode}, con la curva de capacidad calorífica comparando Einstein y Debye.`}>
        {/* red de osciladores */}
        {Array.from({ length: 20 }, (_, i) => {
          const col = i % 5, row = Math.floor(i / 5)
          const ph = LATTICE_PHASES[i]
          const cx = 28 + col * 26 + Math.sin(wOf(i) * t + ph) * amp * 0.6
          const cy = 26 + row * 21 + Math.cos(wOf(i) * 1.13 * t + ph) * amp * 0.35
          return (
            <g key={i}>
              {col < 4 && (
                <line x1={cx} y1={cy}
                  x2={28 + (col + 1) * 26 + Math.sin(wOf(i + 1) * t + LATTICE_PHASES[i + 1]) * amp * 0.6}
                  y2={26 + row * 21 + Math.cos(wOf(i + 1) * 1.13 * t + LATTICE_PHASES[i + 1]) * amp * 0.35}
                  strokeWidth="0.9" className="stroke-muted-foreground/30" />
              )}
              {row < 3 && (
                <line x1={cx} y1={cy}
                  x2={28 + col * 26 + Math.sin(wOf(i + 5) * t + LATTICE_PHASES[i + 5]) * amp * 0.6}
                  y2={26 + (row + 1) * 21 + Math.cos(wOf(i + 5) * 1.13 * t + LATTICE_PHASES[i + 5]) * amp * 0.35}
                  strokeWidth="0.9" className="stroke-muted-foreground/30" />
              )}
              <circle cx={cx} cy={cy} r="4.2" className="fill-amber-500 dark:fill-amber-400" stroke="none" />
            </g>
          )
        })}
        <text x="93" y="118" fontSize="9" textAnchor="middle" className="fill-muted-foreground">
          {mode === 'einstein' ? 'todos los osciladores: misma ω' : 'modos con ω hasta ω_D'}
        </text>
        {/* curvas C_V */}
        <line x1="180" y1="158" x2="348" y2="158" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <line x1="180" y1="96" x2="180" y2="158" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <text x="176" y="92" fontSize="8.5" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">C/3Nk</text>
        <line x1="180" y1="122" x2="348" y2="122" strokeWidth="1" strokeDasharray="3 3" className="stroke-muted-foreground/40" />
        <text x="348" y="119" fontSize="7.5" textAnchor="end" className="fill-muted-foreground">Dulong–Petit</text>
        <path d={(() => {
          const pts: string[] = []
          for (let i = 0; i <= 60; i++) {
            const tf = 0.03 + (i / 60) * 1.37
            pts.push(i === 0 ? `M ${(180 + tf / 1.4 * 164).toFixed(1)} ${(158 - einsteinCV(1 / tf) * 36).toFixed(1)}` : `L ${(180 + tf / 1.4 * 164).toFixed(1)} ${(158 - einsteinCV(1 / tf) * 36).toFixed(1)}`)
          }
          return pts.join(' ')
        })()} fill="none" strokeWidth="2" className="stroke-amber-600 dark:stroke-amber-400" />
        <path d={(() => {
          const pts: string[] = []
          for (let i = 0; i <= 60; i++) {
            const tf = 0.03 + (i / 60) * 1.37
            pts.push(i === 0 ? `M ${(180 + tf / 1.4 * 164).toFixed(1)} ${(158 - debyeCV(1 / tf) * 36).toFixed(1)}` : `L ${(180 + tf / 1.4 * 164).toFixed(1)} ${(158 - debyeCV(1 / tf) * 36).toFixed(1)}`)
          }
          return pts.join(' ')
        })()} fill="none" strokeWidth="2" strokeDasharray="5 3" className="stroke-teal-600 dark:stroke-teal-400" />
        <circle cx={180 + tFrac / 1.4 * 164} cy={158 - (mode === 'einstein' ? cvE : cvD) * 36} r="3.4" className="fill-amber-600 dark:fill-amber-300" stroke="none" />
        <text x="264" y="172" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">T/Θ · a baja T: Debye ∝ T³ (línea teal) vs Einstein exponencial</text>
        <text x="264" y="184" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">ámbar: Einstein · teal: Debye · punto: tu T</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 12 · EL MAR DE FERMI: EL ESCALÓN QUE SE DIFUMINA (Notas 26 y 27)
// ─────────────────────────────────────────────────────────────────────────────

const FERMI_N = 16               // niveles mostrados
const FERMI_FILL = 10            // llenos a T=0 (20 electrones)
const fermiInit = (): boolean[][] =>
  Array.from({ length: FERMI_N }, (_, j) => [j < FERMI_FILL, j < FERMI_FILL])

export function FermiSeaVisual() {
  const reduced = usePrefersReducedMotion()
  const [playing, setPlaying] = useState(!reduced)
  const [kT, setKT] = useState(0.06)   // kT en unidades de espaciado δ
  const [excited, setExcited] = useState<boolean[][]>(fermiInit)

  const EF = FERMI_FILL - 0.5
  const f = (E: number) => 1 / (Math.exp((E - EF) / kT) + 1)

  useTicker(playing, 210, () => {
    setExcited(Array.from({ length: FERMI_N }, (_, j) => {
      const p = f(j)
      return [Math.random() < p, Math.random() < p]
    }))
  })

  const nExcited = excited.reduce((a, lv, j) => a + (j >= FERMI_FILL ? lv.filter(Boolean).length : 0), 0)
  const nBelow = excited.reduce((a, lv, j) => a + (j < FERMI_FILL ? lv.filter(Boolean).length : 0), 0)

  return (
    <VisualFrame
      title="El mar de Fermi: el escalón que se difumina · Notas 26 y 27"
      caption={<>A <InlineMath>{'T\\to 0'}</InlineMath>, la ocupación es un escalón perfecto: 1 bajo <InlineMath>{'\\varepsilon_F'}</InlineMath>, 0 encima — el «mar de Fermi», con dos electrones (↑↓) por nivel. Sube <InlineMath>{'T'}</InlineMath>: solo los estados CERCA de <InlineMath>{'\\varepsilon_F'}</InlineMath> parpadean de nivel — por eso el gas de electrones apenas aporta calor (el lineal <InlineMath>{'\\gamma T'}</InlineMath> de la Nota 27) mientras los fonones aportan <InlineMath>{'T^3'}</InlineMath>.</>}
      controls={
        <>
          <PlayControls playing={playing} onToggle={() => setPlaying(p => !p)} onReset={() => setKT(0.06)} />
          <RangeControl label="temperatura" value={kT} min={0.005} max={0.9} step={0.005} onChange={setKT} display={`kT=${fmt(kT, 2)} δ`} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="ε_F">{fmt(EF + 0.5, 0)} δ</ChipStat>
            <ChipStat label="electrones bajo ε_F">{nBelow}/20</ChipStat>
            <ChipStat label="excitados sobre ε_F">{nExcited}</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel={`Escalera de dieciséis niveles con electrones que llenan el mar de Fermi; con k T de ${fmt(kT, 2)} espaciados, la ocupación cerca del nivel de Fermi fluctúa.`}>
        {Array.from({ length: FERMI_N }, (_, j) => {
          const y = 166 - j * 10
          const isEF = j === FERMI_FILL
          return (
            <g key={j}>
              <line x1="26" y1={y} x2="56" y2={y} strokeWidth="1.6" className={isEF ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-muted-foreground/40'} />
              {excited[j].map((on, c) => (
                <g key={c} style={{ opacity: on ? 1 : 0.08, transition: 'opacity 260ms' }}>
                  <circle cx={34 + c * 14} cy={y - 4} r="3.2" className="fill-amber-500 dark:fill-amber-400" stroke="none" />
                  <text x={34 + c * 14} y={y - 1} fontSize="6" textAnchor="middle" fill="#fff" fontWeight="700">{c === 0 ? '↑' : '↓'}</text>
                </g>
              ))}
            </g>
          )
        })}
        <line x1="22" y1={166 - FERMI_FILL * 10} x2="150" y2={166 - FERMI_FILL * 10} strokeWidth="1.2" strokeDasharray="4 3" className="stroke-amber-700/70 dark:stroke-amber-300/70" />
        <text x="152" y={166 - FERMI_FILL * 10 - 8} fontSize="9" fontStyle="italic" className="fill-amber-700 dark:fill-amber-300">ε_F</text>

        {/* curva f(E) */}
        <line x1="196" y1="158" x2="348" y2="158" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <line x1="196" y1="34" x2="196" y2="158" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <text x="192" y="30" fontSize="8.5" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">f(E)</text>
        <text x="348" y="170" fontSize="8.5" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">E</text>
        <path d={(() => {
          const pts: string[] = []
          for (let i = 0; i <= 70; i++) {
            const E = -1 + (i / 70) * 18
            const x = 196 + ((E + 1) / 18) * 152
            const y = 158 - f(E) * 116
            pts.push(i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : `L ${x.toFixed(1)} ${y.toFixed(1)}`)
          }
          return pts.join(' ')
        })()} fill="none" strokeWidth="2.4" className="stroke-amber-600 dark:stroke-amber-400" strokeLinecap="round" />
        <line x1={196 + ((EF + 1) / 18) * 152} y1="158" x2={196 + ((EF + 1) / 18) * 152} y2="38" strokeWidth="1" strokeDasharray="4 3" className="stroke-muted-foreground/50" />
        <text x={196 + ((EF + 1) / 18) * 152} y="176" fontSize="8" textAnchor="middle" className="fill-muted-foreground">ε_F</text>
        <text x="272" y="192" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">{'f(E)=1/(e^{(E−εF)/kT}+1): solo la frontera se difumina'}</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 13 · ESPINES EN EL CAMPO: DE CURIE A LA SATURACIÓN (Nota 28)
// ─────────────────────────────────────────────────────────────────────────────

const SPIN_ROWS = 6, SPIN_COLS = 6
const spinsInit = (): boolean[] => Array.from({ length: SPIN_ROWS * SPIN_COLS }, () => Math.random() < 0.5)

export function ParamagnetVisual() {
  const reduced = usePrefersReducedMotion()
  const [playing, setPlaying] = useState(!reduced)
  const [x, setX] = useState(0.8)          // x = μB/kT
  const [spins, setSpins] = useState<boolean[]>(spinsInit)

  useTicker(playing, 120, () => {
    setSpins(prev => {
      const s = [...prev]
      const i = Math.floor(Math.random() * s.length)
      const dE = s[i] ? 2 * x : -2 * x        // voltear ↑→↓ cuesta 2μB; ↓→↑ libera
      if (dE <= 0 || Math.random() < Math.exp(-dE)) s[i] = !s[i]
      return s
    })
  })

  const M = spins.filter(Boolean).length * 2 - SPIN_ROWS * SPIN_COLS
  const frac = M / (SPIN_ROWS * SPIN_COLS)

  return (
    <VisualFrame
      title="Espines en el campo: de Curie a la saturación · Nota 28"
      caption={<>Cada espín <InlineMath>{'J=\\tfrac12'}</InlineMath> en el campo <InlineMath>{'B'}</InlineMath> tiene dos energías: <InlineMath>{'E_\\uparrow=-\\mu B'}</InlineMath> y <InlineMath>{'E_\\downarrow=+\\mu B'}</InlineMath>. El Monte Carlo voltea espines al azar aceptando con <InlineMath>{'e^{-\\Delta E/kT}'}</InlineMath>. El control es el cociente <InlineMath>{'x=\\mu B/kT'}</InlineMath>: si <InlineMath>{'x\\ll1'}</InlineMath> el campo apenas sesga y <InlineMath>{'M\\approx\\mu B/kT'}</InlineMath> (Curie); si <InlineMath>{'x\\gg1'}</InlineMath> todos se alinean (saturación de Pauli). La curva teórica es <InlineMath>{'M=M_{\\text{sat}}\\tanh(x)'}</InlineMath>.</>}
      controls={
        <>
          <PlayControls playing={playing} onToggle={() => setPlaying(p => !p)} onReset={() => { setSpins(spinsInit()); setX(0.8) }} />
          <RangeControl label="campo vs temperatura" value={x} min={0} max={4} step={0.05} onChange={setX} display={`μB/kT=${fmt(x, 2)}`} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="M medida">{fmt(frac, 2)} M_sat</ChipStat>
            <ChipStat label="M tanh(x)">{fmt(Math.tanh(x), 2)} M_sat</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel={`Rejilla de treinta y seis espines que se voltean aleatoriamente bajo un campo; con mu B sobre k T igual a ${fmt(x, 2)}, la magnetización medida tiende a tangente hiperbólica de x.`}>
        {spins.map((up, i) => {
          const c = i % SPIN_COLS, r = Math.floor(i / SPIN_COLS)
          const cx = 34 + c * 20, cy = 20 + r * 21
          return (
            <g key={i} style={{ transform: `rotate(${up ? 0 : 180}deg)`, transformOrigin: `${cx}px ${cy}px`, transition: 'transform 200ms' }}>
              <line x1={cx} y1={cy + 6} x2={cx} y2={cy - 7} strokeWidth="2.2" className={up ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-muted-foreground/50'} strokeLinecap="round" />
              <path d={`M ${cx - 3.4} ${cy - 3.4} L ${cx} ${cy - 8.4} L ${cx + 3.4} ${cy - 3.4}`} fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={up ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-muted-foreground/50'} />
            </g>
          )
        })}
        {/* curva M(x) */}
        <line x1="176" y1="120" x2="348" y2="120" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <line x1="176" y1="26" x2="176" y2="120" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <text x="172" y="24" fontSize="8.5" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">M/M_sat</text>
        <text x="348" y="132" fontSize="8.5" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">μB/kT</text>
        <path d={(() => {
          const pts: string[] = []
          for (let i = 0; i <= 50; i++) {
            const xv = (i / 50) * 4
            pts.push(i === 0 ? `M ${(176 + xv / 4 * 172).toFixed(1)} ${(120 - Math.tanh(xv) * 46).toFixed(1)}` : `L ${(176 + xv / 4 * 172).toFixed(1)} ${(120 - Math.tanh(xv) * 46).toFixed(1)}`)
          }
          return pts.join(' ')
        })()} fill="none" strokeWidth="2.4" className="stroke-amber-600 dark:stroke-amber-400" strokeLinecap="round" />
        <circle cx={176 + x / 4 * 172} cy={120 - Math.tanh(x) * 46} r="3.4" className="fill-amber-600 dark:fill-amber-300" stroke="none" />
        <text x="262" y="146" fontSize="8.5" textAnchor="middle" className="fill-muted-foreground">x ≪ 1: Curie (M ∝ B/T) · x ≫ 1: saturación</text>
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 14 · LA CONDENSACIÓN DE BOSE–EINSTEIN (Notas 29, 30, 30p y 31)
// ─────────────────────────────────────────────────────────────────────────────

const BEC_N = 140
const BEC_LEVELS = 6               // 1 base + 5 excitados

export function BECVisual() {
  const [t, setT] = useState(1.0)   // T/T_c

  const n0Frac = t < 1 ? 1 - Math.pow(t, 1.5) : 0
  const n0 = Math.round(BEC_N * n0Frac)
  // reparto de los excitados con pesos tipo Bose (suave en t)
  const weights = Array.from({ length: BEC_LEVELS - 1 }, (_, i) => 1 / (Math.exp((i + 1) / Math.max(t, 0.12) / 1.35) - 1))
  const wSum = weights.reduce((a, b) => a + b, 0)
  const excitedCounts = weights.map(w => Math.round((BEC_N - n0) * (w / wSum)))

  const dots = (levelIdx: number): { x: number; y: number }[] => {
    const y0 = levelIdx === 0 ? 168 : 168 - levelIdx * 26
    const count = levelIdx === 0 ? n0 : excitedCounts[levelIdx - 1]
    return Array.from({ length: count }, (_, i) => ({
      x: 52 + (i % 14) * 11.5,
      y: y0 - 5 - Math.floor(i / 14) * 9,
    }))
  }

  return (
    <VisualFrame
      title="La condensación de Bose–Einstein · Notas 29, 30, 30p y 31"
      caption={<>Baja la temperatura por debajo de <InlineMath>{'T_c'}</InlineMath>: los bosones — que a alta temperatura reparten su población entre todos los niveles — se acumulan MACROSCÓPICAMENTE en el estado base. La fracción de condensado es <InlineMath>{'n_0/N=1-(T/T_c)^{3/2}'}</InlineMath> (la curva): en <InlineMath>{'T=T_c'}</InlineMath> arranca en cero y a <InlineMath>{'T\\to0'}</InlineMath> tiende a 1 — toda la muestra en un solo estado cuántico. Esa población gigante en la base es el BEC de las Notas 30–31, y su firma termodinámica es el pico de <InlineMath>{'C_V'}</InlineMath> en <InlineMath>{'T_c'}</InlineMath> que cierra la Nota 31.</>}
      controls={
        <>
          <RangeControl label="temperatura" value={t} min={0} max={1.8} step={0.02} onChange={setT} display={`T=${fmt(t, 2)} T_c`} />
          <span className="ml-auto flex flex-wrap items-center gap-1.5">
            <ChipStat label="en el estado base">{n0}/{BEC_N} = {fmt(n0Frac * 100, 0)}%</ChipStat>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel={`Niveles de energía con ${BEC_N} bosones; con T sobre T c de ${fmt(t, 2)}, la fracción de condensado es ${fmt(n0Frac * 100, 0)} por ciento.`}>
        {Array.from({ length: BEC_LEVELS }, (_, i) => {
          const y = 174 - i * 26
          return (
            <g key={i}>
              <line x1="30" y1={y} x2="222" y2={y} strokeWidth={i === 0 ? 2.4 : 1.4} className={i === 0 ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-muted-foreground/40'} />
              <text x="28" y={y + 3} fontSize="8" textAnchor="end" fontStyle="italic" className="fill-muted-foreground">{i === 0 ? 'ε₀' : `ε${i}`}</text>
              {i === 0 && <text x="226" y={y + 3} fontSize="8.5" className="fill-amber-700 dark:fill-amber-300" fontWeight="700">← ¡condensado!</text>}
            </g>
          )
        })}
        {/* los bosones */}
        {Array.from({ length: BEC_LEVELS }, (_, i) =>
          dots(i).map((d, k) => (
            <circle key={`${i}-${k}`} cx={d.x} cy={d.y} r="2.5" className="fill-amber-500/85 dark:fill-amber-400/80" stroke="none" style={{ transition: 'cy 450ms ease-out, cx 450ms ease-out' }} />
          )),
        )}
        {/* curva n0/N */}
        <line x1="262" y1="164" x2="348" y2="164" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <line x1="262" y1="34" x2="262" y2="164" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <text x="258" y="30" fontSize="8.5" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">n₀/N</text>
        <path d={(() => {
          const pts: string[] = []
          for (let i = 0; i <= 60; i++) {
            const tv = (i / 60) * 1.8
            const v = tv < 1 ? 1 - Math.pow(tv, 1.5) : 0
            pts.push(i === 0 ? `M ${(262 + tv / 1.8 * 86).toFixed(1)} ${(164 - v * 124).toFixed(1)}` : `L ${(262 + tv / 1.8 * 86).toFixed(1)} ${(164 - v * 124).toFixed(1)}`)
          }
          return pts.join(' ')
        })()} fill="none" strokeWidth="2.4" className="stroke-amber-600 dark:stroke-amber-400" strokeLinecap="round" />
        <line x1={262 + (1 / 1.8) * 86} y1="164" x2={262 + (1 / 1.8) * 86} y2="36" strokeWidth="1.1" strokeDasharray="4 3" className="stroke-muted-foreground/50" />
        <text x={262 + (1 / 1.8) * 86} y="176" fontSize="8" textAnchor="middle" className="fill-muted-foreground">T_c</text>
        <circle cx={262 + (t / 1.8) * 86} cy={164 - n0Frac * 124} r="3.4" className="fill-amber-600 dark:fill-amber-300" stroke="none" />
      </VisualCanvas>
    </VisualFrame>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 15 · LAS DISTRIBUCIONES ⟨n(ε)⟩: MB vs BE vs FD (Nota 25)
// ─────────────────────────────────────────────────────────────────────────────

export function OccupationVisual() {
  const [kT, setKT] = useState(0.2)      // kT en unidades de μ
  const MU = 1
  const CLIP = 4

  const curves = {
    mb: (eps: number) => Math.exp((MU - eps) / kT),
    be: (eps: number) => (eps > MU + 0.02 ? 1 / (Math.exp((eps - MU) / kT) - 1) : CLIP),
    fd: (eps: number) => 1 / (Math.exp((eps - MU) / kT) + 1),
  }

  const pathOf = (f: (e: number) => number) => (() => {
    const pts: string[] = []
    for (let i = 0; i <= 120; i++) {
      const eps = (i / 120) * 2.2 * MU
      const x = 24 + (eps / (2.2 * MU)) * 324
      const y = 162 - Math.min(CLIP, f(eps)) * 32
      pts.push(i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : `L ${x.toFixed(1)} ${y.toFixed(1)}`)
    }
    return pts.join(' ')
  })()

  return (
    <VisualFrame
      title="Las distribuciones ⟨n(ε)⟩: MB vs BE vs FD · Nota 25"
      caption={<>Las tres distribuciones de ocupación media del gran canónico: <strong>FD</strong> <InlineMath>{'\\langle n\\rangle=1/(e^{(\\varepsilon-\\mu)/kT}+1)'}</InlineMath> (teal) satura en 1 — Pauli; <strong>BE</strong> <InlineMath>{'\\langle n\\rangle=1/(e^{(\\varepsilon-\\mu)/kT}-1)'}</InlineMath> (violeta) diverge cuando <InlineMath>{'\\varepsilon\\to\\mu'}</InlineMath> — los bosones se amontonan; <strong>MB</strong> <InlineMath>{'\\langle n\\rangle=e^{-(\\varepsilon-\\mu)/kT}'}</InlineMath> (ámbar) no conoce límites. MB es la aproximación clásica: solo vale donde <InlineMath>{'\\langle n\\rangle\\ll1'}</InlineMath>, justo donde BE y FD se le pegan por encima. Baja <InlineMath>{'T'}</InlineMath> y mira las cuánticas separarse.</>}
      controls={
        <>
          <RangeControl label="temperatura" value={kT} min={0.04} max={0.5} step={0.01} onChange={setKT} display={`kT=${fmt(kT, 2)} μ`} />
          <span className="ml-auto flex flex-wrap items-center gap-2 text-[10px] font-semibold">
            <span className="inline-flex items-center gap-1"><span className="h-0.5 w-4 rounded bg-amber-600 dark:bg-amber-400" aria-hidden />MB</span>
            <span className="inline-flex items-center gap-1"><span className="h-0.5 w-4 rounded bg-teal-600 dark:bg-teal-400" aria-hidden />FD</span>
            <span className="inline-flex items-center gap-1"><span className="h-0.5 w-4 rounded bg-violet-600 dark:bg-violet-400" aria-hidden />BE</span>
          </span>
        </>
      }
    >
      <VisualCanvas ariaLabel={`Gráfica de las tres distribuciones de ocupación media con k T de ${fmt(kT, 2)} mu: Fermi-Dirac satura en uno, Bose-Einstein diverge cerca de mu y Maxwell-Boltzmann decae exponencialmente.`}>
        <line x1="24" y1="162" x2="348" y2="162" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <line x1="24" y1="26" x2="24" y2="162" strokeWidth="1.3" className="stroke-muted-foreground/40" />
        <text x="20" y="22" fontSize="8.5" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">⟨n⟩</text>
        <text x="348" y="174" fontSize="9" fontStyle="italic" textAnchor="end" className="fill-muted-foreground">ε</text>
        {[1, 2, 3, 4].map(v => (
          <g key={v}>
            <line x1="24" y1={162 - v * 32} x2="348" y2={162 - v * 32} strokeWidth="0.7" className="stroke-muted-foreground/25" />
            <text x="20" y={162 - v * 32 + 3} fontSize="7.5" textAnchor="end" className="fill-muted-foreground">{v}</text>
          </g>
        ))}
        <line x1={24 + (MU / (2.2 * MU)) * 324} y1="162" x2={24 + (MU / (2.2 * MU)) * 324} y2="26" strokeWidth="1.1" strokeDasharray="4 3" className="stroke-muted-foreground/50" />
        <text x={28 + (MU / (2.2 * MU)) * 324} y="36" fontSize="8.5" className="fill-muted-foreground">ε = μ</text>
        <path d={pathOf(curves.fd)} fill="none" strokeWidth="2.4" className="stroke-teal-600 dark:stroke-teal-400" strokeLinecap="round" />
        <path d={pathOf(curves.be)} fill="none" strokeWidth="2.4" strokeDasharray="6 3.5" className="stroke-violet-600 dark:stroke-violet-400" strokeLinecap="round" />
        <path d={pathOf(curves.mb)} fill="none" strokeWidth="2.4" className="stroke-amber-600 dark:stroke-amber-400" strokeLinecap="round" />
        <text x="60" y="146" fontSize="8.5" className="fill-amber-700 dark:fill-amber-300">MB: vale solo si ⟨n⟩ ≪ 1</text>
        <text x="196" y="52" fontSize="8.5" className="fill-violet-700 dark:fill-violet-300">BE diverge al acercarse a μ</text>
        <text x="300" y="66" fontSize="8.5" className="fill-teal-700 dark:fill-teal-300">FD → 1 (Pauli)</text>
      </VisualCanvas>
    </VisualFrame>
  )
}
