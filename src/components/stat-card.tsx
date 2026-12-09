'use client'

import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

// ─────────────────────────────────────────────────────────────────────────────
// Tarjeta de estadística con FIX de visualización: la versión anterior
// interpolaba clases Tailwind dinámicamente (`bg-${tone}-100`), que Tailwind
// nunca compila (su escáner es estático) y los iconos perdían el fondo de
// color. Aquí cada tono es una cadena estática y completa.
// ─────────────────────────────────────────────────────────────────────────────
const TONE_BG: Record<string, string> = {
  teal: 'bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300',
  amber: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
  violet: 'bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300',
  sky: 'bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300',
  emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  rose: 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
}

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = 'teal',
}: {
  label: string
  value: number | string
  icon: any
  tone?: string
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-lg',
            TONE_BG[tone] ?? TONE_BG.teal,
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="text-2xl font-bold leading-none">{value}</div>
          <div className="text-xs text-muted-foreground">{label}</div>
        </div>
      </CardContent>
    </Card>
  )
}
