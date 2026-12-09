'use client'

import type { SubjectId } from '@/data/subjects'
import { SubjectQuantumHome } from '@/components/subject-quantum-home'
import { SubjectStatsHome } from '@/components/subject-stats-home'

// Dispatcher del home de asignatura: la vista `subject` del store llega con
// el id de la asignatura y aquí se elige su home correspondiente. Cuando
// Mecánica Estadística registre unidades, sus vistas colgarán de este punto.
export function SubjectHome({ subjectId }: { subjectId: SubjectId }) {
  if (subjectId === 'mecanica-estadistica') return <SubjectStatsHome />
  return <SubjectQuantumHome />
}
