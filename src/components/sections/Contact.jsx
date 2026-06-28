import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import FadeIn from '../ui/FadeIn'
import Button from '../ui/Button'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    e.target.reset()
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="section-padding border-t border-border">
      <div className="container-custom">
        <div className="mx-auto max-w-lg">
          <SectionHeading
            eyebrow="Contact"
            title="Get in touch"
            subtitle="Questions about AI in healthcare? We'd like to hear from you."
          />

          <FadeIn>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="mb-2 block text-[13px] font-medium text-muted">
                  Name
                </label>
                <input type="text" id="name" name="name" required className="input-field" placeholder="Your name" />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-[13px] font-medium text-muted">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="input-field"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-[13px] font-medium text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="input-field resize-none"
                  placeholder="Your message"
                />
              </div>

              <Button type="submit" className="w-full">
                Send message
              </Button>

              {submitted && (
                <p className="text-center text-[14px] text-accent" role="status" aria-live="polite">
                  Thank you — your message has been received.
                </p>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
