'use client'

// ════════════════════════════════════════════════════════════════════════════
// SM VISUALS — el registro de visualizaciones interactivas de las clases.
// ════════════════════════════════════════════════════════════════════════════
// Un mapa clase → visualización animada e interactiva (una por clase, algunas
// compartidas por afinidad didáctica — siempre con el contenido de ESA clase).
// Las visualizaciones son un COMPLEMENTO de la plataforma: no sustituyen la
// figura decorativa de la cabecera (sm-figure) ni el contenido del profesor;
// añaden la capa de «juega con la física» que el formato apunte no puede dar.
// Animaciones nativas de web (SVG + requestAnimationFrame + transiciones CSS):
// ligeras, interactivas, sin binarios ni dependencias nuevas — el espíritu de
// manim adaptado al navegador.

import type { ComponentType } from 'react'
import {
  CountingTableVisual, EnsembleVisual, GasEntropyVisual, GammaLadderVisual, OscillatorPhaseVisual,
  RandomWalkVisual, SphereShellVisual, BathVisual, ThreeStatsVisual,
} from './visuals/visuals-1'
import {
  BECVisual, BlackbodyVisual, BoltzmannZVisual, FermiSeaVisual,
  OccupationVisual, ParamagnetVisual, SolidCVVisual,
} from './visuals/visuals-2'

/** El registro: id de clase → componente de visualización. */
const SM_VISUALS: Record<string, ComponentType> = {
  'sm-13': OscillatorPhaseVisual,      // la elipse de fase del oscilador
  'sm-13p': SphereShellVisual,         // la N-esfera y la cáscara (Cavalieri)
  'sm-13pp': GammaLadderVisual,        // la función Γ: el factorial continuo
  'sm-14': CountingTableVisual,        // ⭐ la tabla de 4 partículas y 2 niveles
  'sm-14p': RandomWalkVisual,          // el paseo aleatorio y la gaussiana
  'sm-15': GasEntropyVisual,           // Ω ∝ Vᴺ → S = Nk ln V
  'sm-16': EnsembleVisual,             // el ensemble y la ergodicidad
  'sm-17': BathVisual,                 // sistema + reservorio → canónica
  'sm-18': ThreeStatsVisual,           // MB · BE · FD
  'sm-18a': BoltzmannZVisual,          // el factor de Boltzmann y Z
  'sm-18p': BoltzmannZVisual,          // McQuarrie cap. 18: Z y gases ideales
  'sm-19': ThreeStatsVisual,           // distribuciones y el criterio q^N/N!
  'sm-20': SolidCVVisual,              // Einstein: C_V del cristal
  'sm-21': ThreeStatsVisual,           // conteos con degeneración
  'sm-22': BlackbodyVisual,            // ⭐ el espectro de Planck en vivo
  'sm-23': ThreeStatsVisual,           // Ξ^BE y Ξ^FD
  'sm-24': SolidCVVisual,              // Debye: fonones y la ley T³
  'sm-25': OccupationVisual,           // ⟨n_k⟩: MB vs BE vs FD
  'sm-26': FermiSeaVisual,             // ⭐ el mar de Fermi
  'sm-27': FermiSeaVisual,             // el calor de los metales: γT + αT³
  'sm-28': ParamagnetVisual,           // Curie vs Pauli: los espines
  'sm-29': BECVisual,                  // el gas de Bose revisitado
  'sm-30': BECVisual,                  // ⭐ la condensación de Bose–Einstein
  'sm-30p': BECVisual,                 // el BEC según Schwartz (Harvard)
  'sm-31': BECVisual,                  // C_V y la transición de fase
  'sm-32': EnsembleVisual,             // ρ̂: el ensemble como objeto cuántico
}

/** ¿Tiene esta clase una visualización interactiva? */
export function hasSmVisual(lessonId: string): boolean {
  return lessonId in SM_VISUALS
}

/** La visualización de una clase (null si no tiene). */
export function getSmVisual(lessonId: string): ComponentType | null {
  return SM_VISUALS[lessonId] ?? null
}

/** El bloque completo: sección «Visualización interactiva» de una clase. */
export function SmVisual({ lessonId }: { lessonId: string }) {
  const Component = SM_VISUALS[lessonId]
  if (!Component) return null
  return <Component />
}
