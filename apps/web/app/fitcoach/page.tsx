'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Dumbbell } from 'lucide-react'
import { Button } from '@workspace/ui/components/button'
import { Textarea } from '@workspace/ui/components/textarea'
import { ScrollArea } from '@workspace/ui/components/scroll-area'
import { MessageBubble } from '@/components/fitcoach/MessageBubble'
import {
  GamificationPanel,
  getLevelIndex,
} from '@/components/fitcoach/GamificationPanel'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const LEVEL_THRESHOLDS = new Set([5, 10, 20, 30, 40])

const STARTERS = [
  'Build me a 3-day muscle-building program',
  'I want to lose fat but keep my muscle',
  'What should I eat around my workouts?',
]

export default function FitCoachPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [messageCount, setMessageCount] = useState(0)
  const [justLeveledUp, setJustLeveledUp] = useState(false)
  const [sessionId] = useState(() => crypto.randomUUID())

  const prevLevelIdxRef = useRef(0)
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const currentLevelIdx = getLevelIndex(messageCount)
  const levelTitles = ['Rookie', 'Amateur', 'Athlete', 'Pro', 'Elite', 'Legend']
  const levelTitle = levelTitles[currentLevelIdx]

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSend = async (text?: string) => {
    const trimmed = (text ?? input).trim()
    if (!trimmed || isLoading) return

    setInput('')
    setError(null)
    setMessages(prev => [...prev, { role: 'user', content: trimmed }])
    setIsLoading(true)

    try {
      const res = await fetch('/api/fitcoach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chatInput: trimmed, sessionId }),
      })

      if (!res.ok) throw new Error(`Request failed: ${res.status}`)

      const data = await res.json()
      if (data.error) throw new Error(data.error)

      setMessages(prev => [...prev, { role: 'assistant', content: data.output }])

      const newCount = messageCount + 1
      const newLevelIdx = getLevelIndex(newCount)

      if (LEVEL_THRESHOLDS.has(newCount) && newLevelIdx > prevLevelIdxRef.current) {
        setJustLeveledUp(true)
        setTimeout(() => setJustLeveledUp(false), 1500)
      }

      prevLevelIdxRef.current = newLevelIdx
      setMessageCount(newCount)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setMessages(prev => prev.slice(0, -1))
    } finally {
      setIsLoading(false)
      textareaRef.current?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-background">
      {/* Header */}
      <header className="shrink-0 border-b border-border/60 px-4 py-3 flex items-center gap-3">
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary text-primary-foreground shrink-0">
            <Dumbbell className="w-4 h-4" />
          </div>
          <span className="font-semibold tracking-tight text-sm">FitCoach</span>
        </div>

        {/* Mobile gamification summary */}
        <div className="flex md:hidden items-center gap-1.5 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{levelTitle}</span>
          {messageCount > 0 && (
            <>
              <span>·</span>
              <span>{messageCount} msgs</span>
            </>
          )}
        </div>
      </header>

      {/* Two-column body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Chat column */}
        <div className="flex flex-col flex-1 overflow-hidden min-w-0">
          {/* Messages */}
          <ScrollArea className="flex-1">
            <div className="py-4 space-y-1 min-h-full">
              {messages.length === 0 && !isLoading ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[60vh] gap-6 px-4">
                  <div className="text-center space-y-2">
                    <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary text-primary-foreground mx-auto">
                      <Dumbbell className="w-6 h-6" />
                    </div>
                    <h2 className="text-base font-semibold">Ready to train?</h2>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      Ask FitCoach anything — workouts, nutrition, recovery, or where to start.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 w-full max-w-sm">
                    {STARTERS.map(s => (
                      <button
                        key={s}
                        onClick={() => handleSend(s)}
                        className="w-full text-left text-sm px-4 py-2.5 rounded-xl border border-border/60 bg-card text-card-foreground hover:bg-muted transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg, i) => (
                    <MessageBubble key={i} role={msg.role} content={msg.content} />
                  ))}
                  {isLoading && <MessageBubble role="assistant" content="__loading__" />}
                </>
              )}
              <div ref={bottomRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="shrink-0 border-t border-border/60 p-4">
            {error && (
              <p className="text-xs text-destructive mb-2">{error}</p>
            )}
            <div className="flex gap-2 items-end">
              <Textarea
                ref={textareaRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask FitCoach…"
                disabled={isLoading}
                rows={1}
                className="flex-1 resize-none max-h-36 min-h-10 py-2.5 text-sm"
              />
              <Button
                size="icon"
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="shrink-0 h-10 w-10"
              >
                <ArrowUp className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-[10px] text-muted-foreground mt-1.5">
              Enter to send · Shift+Enter for new line
            </p>
          </div>
        </div>

        {/* Gamification sidebar — desktop only */}
        <aside className="hidden md:flex md:w-72 shrink-0 border-l border-border/60 overflow-y-auto">
          <GamificationPanel
            messageCount={messageCount}
            justLeveledUp={justLeveledUp}
          />
        </aside>
      </div>
    </div>
  )
}
