'use client'

import { useEffect, useState } from 'react'
import {
  Dumbbell,
  Flame,
  Zap,
  Trophy,
  Star,
  Crown,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react'
import { Progress } from '@workspace/ui/components/progress'
import { Separator } from '@workspace/ui/components/separator'
import { cn } from '@workspace/ui/lib/utils'

const LEVELS = [
  { min: 0, next: 5, title: 'Rookie', Icon: Dumbbell },
  { min: 5, next: 10, title: 'Amateur', Icon: Flame },
  { min: 10, next: 20, title: 'Athlete', Icon: Zap },
  { min: 20, next: 30, title: 'Pro', Icon: Trophy },
  { min: 30, next: 40, title: 'Elite', Icon: Star },
  { min: 40, next: Infinity, title: 'Legend', Icon: Crown },
]

export function getLevelIndex(count: number): number {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    const level = LEVELS[i]
    if (level && count >= level.min) return i
  }
  return 0
}

function getLevelInfo(count: number) {
  const idx = getLevelIndex(count)
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const level = LEVELS[idx]!
  const progress =
    level.next === Infinity
      ? 100
      : Math.round(((count - level.min) / (level.next - level.min)) * 100)
  return { level, idx, progress }
}

interface GamificationPanelProps {
  messageCount: number
  justLeveledUp: boolean
}

export function GamificationPanel({ messageCount, justLeveledUp }: GamificationPanelProps) {
  const { level, idx, progress } = getLevelInfo(messageCount)
  const { Icon } = level
  const nextLevel = LEVELS[idx + 1]
  const [pulsing, setPulsing] = useState(false)

  useEffect(() => {
    if (justLeveledUp) {
      setPulsing(true)
      const t = setTimeout(() => setPulsing(false), 1000)
      return () => clearTimeout(t)
    }
  }, [justLeveledUp])

  return (
    <div className="flex flex-col gap-5 p-5 h-full">
      <div>
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">
          Your Progress
        </p>

        {/* Level badge */}
        <div
          className={cn(
            'flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-300',
            pulsing
              ? 'bg-orange-500/10 border-orange-500/30 ring-1 ring-orange-500/20'
              : 'bg-card border-border/60'
          )}
        >
          <div
            className={cn(
              'flex items-center justify-center w-10 h-10 rounded-lg shrink-0 transition-colors',
              pulsing ? 'bg-orange-500/20 text-orange-400' : 'bg-muted text-muted-foreground'
            )}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium leading-none mb-1">
              Level
            </span>
            <span
              className={cn(
                'text-lg font-bold tracking-tight leading-none transition-colors',
                pulsing ? 'text-orange-400' : 'text-foreground'
              )}
            >
              {level.title}
            </span>
          </div>
          {pulsing && (
            <span className="ml-auto text-[10px] font-medium text-orange-400 uppercase tracking-wide animate-pulse">
              Level up!
            </span>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
            {nextLevel ? `To ${nextLevel.title}` : 'Max Rank'}
          </span>
          <span className="text-xs tabular-nums font-medium text-muted-foreground">
            {nextLevel ? `${messageCount} / ${nextLevel.min}` : '∞'}
          </span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      {/* Message stat */}
      <div className="flex items-center gap-2 text-muted-foreground">
        <MessageSquare className="w-3.5 h-3.5 shrink-0" />
        <span className="text-xs">
          <span className="font-semibold tabular-nums text-foreground">{messageCount}</span>
          {' '}messages this session
        </span>
      </div>

      <Separator />

      {/* Milestone list */}
      <div className="flex-1">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">
          Milestones
        </p>
        <div className="space-y-0.5">
          {LEVELS.map((l, i) => {
            const LIcon = l.Icon
            const achieved = messageCount >= l.min
            const isCurrent = i === idx
            return (
              <div
                key={l.title}
                className={cn(
                  'flex items-center gap-2.5 py-1.5 px-2 rounded-lg text-xs transition-colors',
                  isCurrent && 'bg-primary/5'
                )}
              >
                <div
                  className={cn(
                    'w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors',
                    achieved
                      ? 'text-foreground'
                      : 'text-muted-foreground/40'
                  )}
                >
                  {achieved ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <LIcon className="w-3.5 h-3.5" />
                  )}
                </div>
                <span
                  className={cn(
                    'font-medium flex-1',
                    isCurrent
                      ? 'text-foreground'
                      : achieved
                      ? 'text-muted-foreground'
                      : 'text-muted-foreground/40'
                  )}
                >
                  {l.title}
                </span>
                <span className="text-[10px] tabular-nums text-muted-foreground/60">
                  {l.min === 0 ? 'Start' : `${l.min} msgs`}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
