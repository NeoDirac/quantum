// ════════════════════════════════════════════════════════════════════════════
// METADATOS DE LOTES — las unidades del curso de Física Estadística.
// ════════════════════════════════════════════════════════════════════════════
// Las notas del profesor Eduardo Ludeña llegan por LOTES de recepción; cada
// lote es una UNIDAD temática del curso. La numeración y los títulos
// originales de las notas se conservan SIEMPRE (Nota 13, 13p, 13pp… 32).

import type { SmLote } from './types'

export interface SmUnitMeta {
  lote: SmLote
  label: string
  title: string
  subtitle: string
  notas: string
}

export const SM_UNITS: SmUnitMeta[] = [
  {
    lote: 1,
    label: 'Lote 1 · Notas 13–18a',
    title: 'Fundamentos: del conteo de microestados a las tres estadísticas',
    subtitle: 'Espacio de fases · Ω y entropía · Γ y N-esfera · herramientas · gas ideal · ensembles · MB, BE y FD',
    notas: 'Notas 13, 13p, 13pp, 14, 14p, 15, 16, 17, 18 y 18a (10 notas)',
  },
  {
    lote: 2,
    label: 'Lote 2 · Notas 18p–27',
    title: 'Aplicaciones: funciones de partición, fotones, cristales y el gas de Fermi',
    subtitle: 'McQuarrie cap. 18 · distribuciones · Einstein y Debye · cuerpo negro · gas de Fermi · metales',
    notas: 'Notas 18p, 19, 20, 21, 22, 23, 24, 25, 26 y 27 (10 notas)',
  },
  {
    lote: 3,
    label: 'Lote 3 · Notas 28–32',
    title: 'Paramagnetismo, gases cuánticos, BEC y matriz densidad',
    subtitle: 'Pauli vs Curie · el gas de Bose · condensación de Bose–Einstein · Schwartz · transición de fase · ρ̂',
    notas: 'Notas 28, 29, 30, 30p, 31 y 32 (6 notas)',
  },
]

export const SM_LOTE_LABELS: Record<SmLote, string> = {
  1: 'Lote 1 · Fundamentos — del conteo de microestados a las tres estadísticas (Notas 13–18a)',
  2: 'Lote 2 · Aplicaciones — funciones de partición, fotones, cristales y el gas de Fermi (Notas 18p–27)',
  3: 'Lote 3 — Paramagnetismo, gases cuánticos, BEC y matriz densidad (Notas 28–32)',
}
