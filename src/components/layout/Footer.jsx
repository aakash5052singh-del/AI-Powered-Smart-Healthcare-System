import { ArrowUp } from 'lucide-react'
import Button from '../ui/Button'

function GitHubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-custom section-padding-sm">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">GTU Summer Training Program 2026</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              AI-Powered Smart Healthcare
            </h3>
            <p className="mt-2 text-[14px] text-subtle">Made using Artificial Intelligence</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              href="#"
              className="gap-2 !px-4 !py-2 !text-[13px]"
              onClick={(e) => e.preventDefault()}
              aria-label="GitHub repository"
            >
              <GitHubIcon />
              GitHub
            </Button>
            <Button
              variant="secondary"
              onClick={scrollToTop}
              className="gap-2 !px-4 !py-2 !text-[13px]"
              aria-label="Back to top"
            >
              <ArrowUp size={16} aria-hidden="true" />
              Back To Top
            </Button>
          </div>
        </div>

        <div className="divider mt-10" />

        <p className="mt-6 text-[13px] text-subtle">
          © 2026 AI-Powered Smart Healthcare. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
