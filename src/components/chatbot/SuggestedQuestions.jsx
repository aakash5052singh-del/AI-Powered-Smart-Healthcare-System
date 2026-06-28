export default function SuggestedQuestions({ questions, onSelect, disabled = false }) {
  if (!questions.length) return null

  return (
    <div className="flex flex-wrap gap-2 px-4 pb-2">
      {questions.map((question) => (
        <button
          key={question}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(question)}
          className="rounded-full border border-border bg-surface px-3 py-1.5 text-left text-[12px] font-medium text-muted transition-[border-color,color,background-color] duration-200 hover:border-accent/30 hover:bg-accent-muted hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {question}
        </button>
      ))}
    </div>
  )
}
