'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { subjectOfView, type SubjectId } from '@/data/subjects'

export type View =
  | { name: 'dashboard' }
  | { name: 'subject'; subjectId: SubjectId }
  | { name: 'chapter-map' }
  | { name: 'concept'; conceptId: string }
  | { name: 'exercise'; exerciseId: string }
  | { name: 'exercises-list'; sectionId?: string }
  | { name: 'book-problems'; sectionId?: string; query?: string }
  | { name: 'book-problem'; problemId: string }
  | { name: 'book-potentials' }
  | { name: 'book-potential'; potentialId: string }
  | { name: 'ch4-topics' }
  | { name: 'ch4-topic'; topicId: string }
  | { name: 'tarea5' }
  | { name: 'tarea5-problem'; problemId: string }
  | { name: 'tarea6' }
  | { name: 'tarea6-problem'; problemId: string }
  | { name: 'ch5-topics' }
  | { name: 'ch5-topic'; topicId: string }
  | { name: 'sm-course' }
  | { name: 'sm-lesson'; lessonId: string }
  | { name: 'sm-exam' }
  | { name: 'sm-problems' }
  | { name: 'sm-problem'; problemId: string }
  | { name: 'tise' }
  | { name: 'exam-prep' }
  | { name: 'concept-graph' }
  | { name: 'decision-tree'; nodeId?: string }
  | { name: 'model-problem'; problemId: string }
  | { name: 'visualizations'; preset?: string }
  | { name: 'exam' }
  | { name: 'training'; preset?: 'book-review' }
  | { name: 'review' }
  | { name: 'spaced-repetition' }
  | { name: 'sm2-stats' }
  | { name: 'bookmarks' }
  | { name: 'study-calendar' }
  | { name: 'progress' }

interface UIState {
  view: View
  setView: (v: View) => void
  sidebarOpen: boolean
  setSidebarOpen: (b: boolean) => void
  /** Escritorio: barra lateral minimizada — el contenido de lectura queda centrado.
   *  (En móvil no aplica: allí la barra siempre es un drawer controlado por sidebarOpen.) */
  sidebarCollapsed: boolean
  setSidebarCollapsed: (b: boolean) => void
  /** Asignatura activa: drivea el sidebar y el chip de contexto de la barra superior. */
  activeSubject: SubjectId
  // student identity (persisted)
  studentId: string | null
  setStudentId: (id: string) => void
}

export const useUI = create<UIState>()(
  persist(
    (set) => ({
      view: { name: 'dashboard' },
      // Al navegar se detecta automáticamente a qué asignatura pertenece la
      // vista (subjectOfView): el sidebar y la barra superior siempre muestran
      // el contexto correcto sin que cada botón tenga que gestionarlo.
      setView: (v) => set((s) => {
        const subject = subjectOfView(v.name, (v as { subjectId?: SubjectId }).subjectId)
        return { view: v, activeSubject: subject ?? s.activeSubject }
      }),
      sidebarOpen: true,
      setSidebarOpen: (b) => set({ sidebarOpen: b }),
      sidebarCollapsed: false,
      setSidebarCollapsed: (b) => set({ sidebarCollapsed: b }),
      activeSubject: 'mecanica-cuantica',
      studentId: null,
      setStudentId: (id) => set({ studentId: id }),
    }),
    {
      name: 'qm-study-ui',
      // Almacenamiento seguro para SSR: en el servidor localStorage no existe y
      // zustand emitía "[zustand persist middleware] Unable to update item…"
      // en cada render (getOrCreateStudentId hace set durante el SSR).
      storage: createJSONStorage(() => {
        if (typeof window === 'undefined') {
          return {
            getItem: () => null,
            setItem: () => undefined,
            removeItem: () => undefined,
          } as unknown as Storage
        }
        return window.localStorage
      }),
      partialize: (s) => ({
        studentId: s.studentId,
        sidebarOpen: s.sidebarOpen,
        sidebarCollapsed: s.sidebarCollapsed,
      }) as any,
    }
  )
)
