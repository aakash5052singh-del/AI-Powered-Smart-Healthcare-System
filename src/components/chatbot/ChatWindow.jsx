import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, X, Bot, RotateCcw } from 'lucide-react'
import MessageBubble from './MessageBubble'
import SuggestedQuestions from './SuggestedQuestions'
import { sendMessageToGemini } from '../../lib/gemini'
import {
  isHealthcareRelated,
  getRejectionMessage,
  SUGGESTED_QUESTIONS,
  WELCOME_MESSAGE,
} from '../../lib/topicValidation'

function createWelcomeMessage() {
  return { id: 'welcome', role: 'assistant', content: WELCOME_MESSAGE }
}

export default function ChatWindow({ isOpen, onClose }) {
  const [messages, setMessages] = useState([createWelcomeMessage()])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  const getChatHistory = (currentMessages) =>
    currentMessages
      .filter((m) => m.id !== 'welcome')
      .map(({ role, content }) => ({ role, content }))

  const handleSend = async (text) => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    setShowSuggestions(false)
    setInput('')

    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    }

    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setIsLoading(true)

    if (!isHealthcareRelated(trimmed)) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            content: getRejectionMessage(),
          },
        ])
        setIsLoading(false)
      }, 400)
      return
    }

    try {
      const history = getChatHistory(updatedMessages).slice(0, -1)
      const response = await sendMessageToGemini(trimmed, history)

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: response.trim(),
        },
      ])
    } catch (error) {
      console.error('Gemini API error:', error)
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content:
            'Sorry, I encountered an error connecting to the AI service. Please check your API key and try again.',
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleSend(input)
  }

  const handleReset = () => {
    setMessages([createWelcomeMessage()])
    setInput('')
    setShowSuggestions(true)
    setIsLoading(false)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed bottom-24 right-4 z-[90] flex h-[min(600px,calc(100dvh-7rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-navy-950/95 shadow-2xl shadow-black/40 backdrop-blur-xl sm:right-6"
          role="dialog"
          aria-modal="true"
          aria-label="AI Healthcare Assistant chat"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-muted">
                <Bot className="h-4 w-4 text-accent" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-[14px] font-semibold text-white">AI Healthcare Assistant</h2>
                <p className="text-[11px] text-subtle">Smart Healthcare · GTU 2026</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg p-2 text-muted transition-colors hover:text-white"
                aria-label="Reset conversation"
                title="Reset conversation"
              >
                <RotateCcw size={16} />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-muted transition-colors hover:text-white"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((msg) => (
              <MessageBubble key={msg.id} role={msg.role} content={msg.content} />
            ))}
            {isLoading && <MessageBubble role="assistant" isTyping />}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {showSuggestions && !isLoading && (
            <SuggestedQuestions
              questions={SUGGESTED_QUESTIONS}
              onSelect={handleSend}
              disabled={isLoading}
            />
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-border p-3">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSubmit(e)
                  }
                }}
                placeholder="Ask about AI in healthcare..."
                rows={1}
                disabled={isLoading}
                className="input-field max-h-24 min-h-[44px] flex-1 resize-none py-2.5 text-[14px]"
                aria-label="Message input"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-navy-950 transition-opacity duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={18} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-subtle">
              Healthcare & AI topics only
            </p>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
