'use client'

import Markdown from 'react-markdown'
import { cn } from '@workspace/ui/lib/utils'

interface MessageBubbleProps {
  role: 'user' | 'assistant'
  content: string
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const md: Record<string, (props: any) => React.ReactElement | null> = {
  p: ({ children }) => (
    <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-4 mb-2 space-y-0.5">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-4 mb-2 space-y-0.5">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="leading-relaxed">{children}</li>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold">{children}</strong>
  ),
  h1: ({ children }) => (
    <h1 className="text-base font-bold mt-3 mb-1.5 first:mt-0">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-sm font-semibold mt-3 mb-1 first:mt-0 uppercase tracking-wide text-muted-foreground">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-sm font-semibold mt-2 mb-0.5 first:mt-0">{children}</h3>
  ),
  code: ({ children }) => (
    <code className="bg-muted px-1 py-0.5 rounded text-xs font-mono">{children}</code>
  ),
  hr: () => <hr className="border-border my-3" />,
}

export function MessageBubble({ role, content }: MessageBubbleProps) {
  const isUser = role === 'user'

  if (content === '__loading__') {
    return (
      <div className="flex justify-start px-4 py-1">
        <div className="rounded-2xl rounded-bl-sm px-4 py-3 bg-card border border-border/60">
          <div className="flex items-center gap-1">
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="block w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce"
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('flex px-4 py-1', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[80%] md:max-w-[72%] rounded-2xl px-4 py-2.5 text-sm',
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-sm'
            : 'bg-card border border-border/60 text-card-foreground rounded-bl-sm'
        )}
      >
        {isUser ? (
          <span className="leading-relaxed whitespace-pre-wrap">{content}</span>
        ) : (
          <Markdown components={md}>{content}</Markdown>
        )}
      </div>
    </div>
  )
}
