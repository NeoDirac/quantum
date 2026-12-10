'use client'

// ════════════════════════════════════════════════════════════════════════════
// SM FIGURES — las figuras SVG de las clases de Física Estadística.
// ════════════════════════════════════════════════════════════════════════════
// Una figura por SmFigure (la elipse del oscilador, la N-esfera, Γ, el conteo,
// la gaussiana, la entropía, el ensemble, el reservorio, las estadísticas, el
// factor de Boltzmann, la función de partición, el cristal, el fotón y el
// mar de Fermi). Versión pequeña (tarjetas del curso) y grande (cabecera de la
// clase, con ejes y etiquetas). Acento visual: ámbar. Extraído de
// sm-topics-view.tsx tal cual.

import type { SmFigure } from '@/data/sm-lessons'
import { cn } from '@/lib/utils'

export interface SmFigureGraphProps {
  type: SmFigure
  large?: boolean
  className?: string
}

const SM_FIG_ARIA: Record<SmFigure, string> = {
  'phase-space': 'Figura: la elipse de energía del oscilador en el plano de fase (q, p), con un punto del sistema recorriéndola',
  'sphere': 'Figura: la N-esfera de momentos con su casquete entre E y E más delta E resaltado en ámbar',
  'gamma': 'Figura: la función Gamma, curva que decae suavemente con puntos marcados en los enteros',
  'counting': 'Figura: cuatro partículas etiquetadas a, b, c y d repartidas entre dos niveles de energía, con el histograma de conteos de los cinco macroestados: uno, cuatro, seis, cuatro y uno microestados',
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

export function SmFigureGraph({ type, large = false, className }: SmFigureGraphProps) {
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
            <line x1="24" y1="14" x2="86" y2="14" strokeWidth="1.8" className={curve} />
            <line x1="24" y1="44" x2="86" y2="44" strokeWidth="1.8" className={curve} />
            <text x="21" y="16.5" fontSize="8" fontStyle="italic" textAnchor="end" className={amberText}>ε₂</text>
            <text x="21" y="46.5" fontSize="8" fontStyle="italic" textAnchor="end" className={amberText}>ε₁</text>
            <circle cx="42" cy="14" r="5" fill="#d97706" stroke="none" />
            <text x="42" y="16.5" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#fff">a</text>
            <circle cx="68" cy="14" r="5" fill="#059669" stroke="none" />
            <text x="68" y="16.5" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#fff">b</text>
            <circle cx="42" cy="44" r="5" fill="#7c3aed" stroke="none" />
            <text x="42" y="46.5" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#fff">c</text>
            <circle cx="68" cy="44" r="5" fill="#e11d48" stroke="none" />
            <text x="68" y="46.5" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#fff">d</text>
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
          <text x="16" y="28" fontSize="9.5" fontStyle="italic" className={textCls}>E</text>
          <line x1="20" y1="102" x2="20" y2="36" strokeWidth="1.2" className={axis} />
          <path d="M 17.4 40.5 L 20 34.5 L 22.6 40.5" strokeWidth="1.2" className={axis} />

          {/* los dos niveles de energía */}
          <line x1="34" y1="52" x2="176" y2="52" strokeWidth="2.2" className={curve} />
          <line x1="34" y1="106" x2="176" y2="106" strokeWidth="2.2" className={curve} />
          <text x="32" y="47" fontSize="11" fontStyle="italic" className={amberText}>ε₂</text>
          <text x="32" y="101" fontSize="11" fontStyle="italic" className={amberText}>ε₁</text>

          {/* las cuatro partículas — etiquetadas y visibles: a, b arriba; c, d abajo */}
          <circle cx="64" cy="52" r="9" fill="#d97706" stroke="none" opacity="0.95" />
          <text x="64" y="55.5" fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#fff">a</text>
          <circle cx="118" cy="52" r="9" fill="#059669" stroke="none" opacity="0.95" />
          <text x="118" y="55.5" fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#fff">b</text>
          <circle cx="64" cy="106" r="9" fill="#7c3aed" stroke="none" opacity="0.95" />
          <text x="64" y="109.5" fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#fff">c</text>
          <circle cx="118" cy="106" r="9" fill="#e11d48" stroke="none" opacity="0.95" />
          <text x="118" y="109.5" fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#fff">d</text>

          {/* el microestado mostrado, bajo el nivel inferior */}
          <text x="105" y="122" fontSize="9" textAnchor="middle" className={textCls}>un microestado: a,b en ε₂ · c,d en ε₁</text>
          <text x="105" y="133" fontSize="9" textAnchor="middle" fontWeight="700" className={amberText}>(n₁,n₂) = (2,2) → macroestado III</text>

          {/* el histograma de los cinco macroestados: Ω = 1, 4, 6, 4, 1 */}
          <text x="250" y="26" fontSize="8.5" textAnchor="middle" className={textCls}>Ω (nº de microestados)</text>
          <text x="250" y="36" fontSize="8.5" textAnchor="middle" fontWeight="700" className={amberText}>Σ Ω = 2⁴ = 16</text>
          {[[200, 9], [221, 36], [242, 54], [263, 36], [284, 9]].map(([bx, h], j) => (
            <g key={bx}>
              <rect
                x={bx} y={118 - h} width="17" height={h} rx="1.5"
                className={j === 2 ? 'fill-amber-500' : 'fill-amber-500/35'}
              />
              <text x={bx + 8.5} y={118 - h - 4} fontSize="8.5" textAnchor="middle" className={j === 2 ? amberText : textCls}>
                {[1, 4, 6, 4, 1][j]}
              </text>
              <text x={bx + 8.5} y={130} fontSize="8.5" textAnchor="middle" fontWeight={j === 2 ? 700 : 400} className={j === 2 ? amberText : textCls}>
                {['I', 'II', 'III', 'IV', 'V'][j]}
              </text>
              <text x={bx + 8.5} y={139} fontSize="7.5" textAnchor="middle" className={j === 2 ? amberText : textCls}>
                {['(4,0)', '(3,1)', '(2,2)', '(1,3)', '(0,4)'][j]}
              </text>
            </g>
          ))}
          <line x1="194" y1="118" x2="307" y2="118" strokeWidth="1.4" className={axis} />
          <text x="105" y="145" fontSize="9" textAnchor="middle" className={textCls}>
            4 partículas × 2 niveles
          </text>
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
