import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import ChatWindow from './ChatWindow'

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <ChatWindow isOpen={isOpen} onClose={() => setIsOpen(false)} />

      <AnimatePresence mode="wait">
        <motion.button
          key={isOpen ? 'close' : 'open'}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setIsOpen((prev) => !prev)}
          className="fixed bottom-5 right-4 z-[91] flex h-14 w-14 items-center justify-center rounded-full border border-border bg-navy-950/90 text-white shadow-lg shadow-black/30 backdrop-blur-xl transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:shadow-accent/10 sm:right-6"
          aria-label={isOpen ? 'Close AI Healthcare Assistant' : 'Open AI Healthcare Assistant'}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <>
              <MessageCircle size={22} aria-hidden="true" />
              <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
              </span>
            </>
          )}
        </motion.button>
      </AnimatePresence>
    </>
  )
}
