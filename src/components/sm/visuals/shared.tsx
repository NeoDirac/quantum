'use client'

// ════════════════════════════════════════════════════════════════════════════
// SM VISUALS · SHARED — las piezas comunes de las visualizaciones interactivas.
// ════════════════════════════════════════════════════════════════════════════
// Animaciones nativas de web (requestAnimationFrame + transiciones CSS), sin
// dependencias nuevas y sin binarios: interactivas, accesibles con teclado y
// respetuosas de prefers-reduced-motion (arrancan en pausa si el usuario pide
// menos movimiento). Acento visual: ámbar (la sección de Estadística).

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

// ─── Utilidades ──────────────────────────────────────────────────────────────

/** Detecta prefers-reduced-motion (reactivo, sin efectos ni refs). */
function subscribeReducedMotion(callback: () => void): () => void {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  )
}

/** Bucle de animación continuo con requestAnimationFrame. `cb(dt, t)` recibe
 *  el intervalo desde el último cuadro y el tiempo total, ambos en segundos.
 *  El tiempo lo acumula el propio bucle (no depende de los renders). */
export function useRaf(active: boolean, cb: (dt: number, t: number) => void) {
  const cbRef = useRef(cb)
  useEffect(() => { cbRef.current = cb })
  useEffect(() => {
    if (!active) return
    let raf = 0
    let last = performance.now()
    let total = 0
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      total += dt
      cbRef.current(dt, total)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active])
}

/** Ticker de paso discreto (para simulaciones Monte Carlo): ejecuta `onStep`
 *  cada `stepMs` milisegundos mientras `active` sea true. */
export function useTicker(active: boolean, stepMs: number, onStep: () => void) {
  const ref = useRef(onStep)
  useEffect(() => { ref.current = onStep })
  useEffect(() => {
    if (!active) return
    const id = window.setInterval(() => ref.current(), stepMs)
    return () => window.clearInterval(id)
  }, [active, stepMs])
}

/** Popcount (número de bits encendidos) — para el conteo de microestados. */
export function popcount(x: number): number {
  let c = 0
  while (x > 0) { c += x & 1; x >>= 1 }
  return c
}

/** Formatea 1.5 → «1,5» con los decimales pedidos. */
export function fmt(x: number, dec = 2): string {
  return x.toFixed(dec).replace('.', ',')
}

// ─── Piezas de interfaz ──────────────────────────────────────────────────────

/** El marco de toda visualización: título, leyenda, controles y lienzo. */
export function VisualFrame({ title, caption, controls, children, footer }: {
  title: string
  caption?: ReactNode
  /** Barra de controles (play/pausa, escaladores…) bajo el lienzo. */
  controls?: ReactNode
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <figure className="overflow-hidden rounded-xl border border-amber-200/70 bg-gradient-to-br from-amber-50/50 to-amber-100/20 dark:border-amber-800/50 dark:from-amber-950/25 dark:to-amber-900/10">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-amber-200/50 bg-amber-100/30 px-4 py-2.5 dark:border-amber-800/40 dark:bg-amber-950/30">
        <span className="text-[13px] font-bold tracking-tight text-amber-800 dark:text-amber-200">{title}</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-700/70 dark:text-amber-300/60">
          Complemento interactivo de la plataforma
        </span>
      </figcaption>
      <div className="p-3 sm:p-4">{children}</div>
      {controls && (
        <div className="flex flex-wrap items-center gap-2 border-t border-amber-200/50 bg-background/60 px-3 py-2.5 dark:border-amber-800/40 sm:px-4">
          {controls}
        </div>
      )}
      {(caption || footer) && (
        <figcaption className="space-y-1.5 border-t border-amber-200/50 px-4 py-3 dark:border-amber-800/40">
          {caption && <p className="text-[12px] leading-5 text-muted-foreground">{caption}</p>}
          {footer}
        </figcaption>
      )}
    </figure>
  )
}

/** Botón redondo de control (play / pausa / paso / reinicio). */
export function ControlButton({ label, onClick, active, children }: {
  label: string
  onClick: () => void
  active?: boolean
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 focus-visible:ring-offset-1 focus-visible:ring-offset-background',
        active
          ? 'border-amber-400 bg-amber-500 text-white shadow-sm'
          : 'border-amber-300/70 bg-background text-amber-700 hover:border-amber-500 hover:bg-amber-50 dark:border-amber-700/60 dark:text-amber-300 dark:hover:bg-amber-950/40',
      )}
    >
      {children}
    </button>
  )
}

/** Botones play/pausa + reinicio ya cableados. */
export function PlayControls({ playing, onToggle, onReset }: {
  playing: boolean
  onToggle: () => void
  onReset: () => void
}) {
  return (
    <>
      <ControlButton label={playing ? 'Pausar la animación' : 'Reproducir la animación'} onClick={onToggle} active={playing}>
        {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
      </ControlButton>
      <ControlButton label="Reiniciar" onClick={onReset}>
        <RotateCcw className="h-3.5 w-3.5" aria-hidden />
      </ControlButton>
    </>
  )
}

/** Un control deslizante etiquetado (input range nativo, accesible). */
export function RangeControl({ label, value, min, max, step, onChange, display }: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  /** Texto a la derecha de la etiqueta (p.ej. «kT = 1,4 ε»). */
  display?: string
}) {
  return (
    <label className="flex min-w-[13rem] flex-1 items-center gap-2.5 text-[11px] font-semibold text-muted-foreground sm:flex-none sm:basis-64">
      <span className="whitespace-nowrap">{label}{display && <span className="ml-1.5 font-mono text-amber-700 dark:text-amber-300">{display}</span>}</span>
      <input
        type="range"
        min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="h-1.5 w-full min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-muted accent-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60"
      />
    </label>
  )
}

/** Una estadística en vivo (lectura numérica con etiqueta). */
export function ChipStat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="inline-flex items-baseline gap-1.5 rounded-lg border border-amber-200/60 bg-background/80 px-2.5 py-1 text-[11px] leading-4 dark:border-amber-800/50">
      <span className="font-semibold text-muted-foreground">{label}</span>
      <span className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-300">{children}</span>
    </span>
  )
}

/** El lienzo SVG estándar de las visualizaciones. */
export function VisualCanvas({ ariaLabel, children, className, viewBox = '0 0 360 200' }: {
  ariaLabel: string
  children: ReactNode
  className?: string
  viewBox?: string
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={ariaLabel}
      className={cn('h-auto w-full select-none', className)}
    >
      {children}
    </svg>
  )
}

/** Trayectoria de la campana gaussiana normalizada, centrada en `cx`,
 *  anchura `sigma` px y altura `h` px — para el paseo aleatorio y otras. */
export function gaussianPath(cx: number, baselineY: number, sigma: number, h: number, span = 3.2): string {
  const pts: string[] = []
  const x0 = cx - span * sigma
  const x1 = cx + span * sigma
  const n = 48
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n
    const z = (x - cx) / sigma
    const y = baselineY - h * Math.exp(-0.5 * z * z)
    pts.push(i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : `L ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
}
