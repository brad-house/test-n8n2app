import Link from 'next/link'
import { Dumbbell } from 'lucide-react'

export default function Page() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
            n8n · Next.js
          </p>
          <h1 className="text-2xl font-bold tracking-tight">Workflow Apps</h1>
        </div>

        <div className="space-y-3">
          <Link
            href="/fitcoach"
            className="group flex items-center gap-4 p-4 rounded-xl border border-border/60 bg-card hover:bg-muted transition-colors"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground shrink-0">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-card-foreground">FitCoach</p>
              <p className="text-xs text-muted-foreground">
                AI personal trainer — workout plans, nutrition, and accountability
              </p>
            </div>
            <span className="text-muted-foreground group-hover:text-foreground transition-colors text-lg leading-none">→</span>
          </Link>
        </div>

        <p className="text-[10px] text-muted-foreground font-mono">
          (Press <kbd className="px-1 py-0.5 rounded border border-border text-[10px]">d</kbd> to toggle dark mode)
        </p>
      </div>
    </div>
  )
}
