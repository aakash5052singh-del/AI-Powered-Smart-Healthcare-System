export default function MessageBubble({ role, content, isTyping = false }) {
  const isUser = role === 'user'

  if (isTyping) {
    return (
      <div className="flex justify-start" aria-live="polite" aria-label="Assistant is typing">
        <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-border bg-surface px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:0ms]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:150ms]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:300ms]" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${
          isUser
            ? 'rounded-br-md bg-accent text-navy-950'
            : 'rounded-bl-md border border-border bg-surface text-white'
        }`}
        role="article"
        aria-label={isUser ? 'Your message' : 'Assistant message'}
      >
        {content}
      </div>
    </div>
  )
}
