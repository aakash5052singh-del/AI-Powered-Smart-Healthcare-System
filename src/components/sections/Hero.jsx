import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import AmbientBackground from '../ui/ParticleBackground'
import FadeIn from '../ui/FadeIn'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100dvh] items-center overflow-hidden pt-16">
      <AmbientBackground />

      <div className="container-custom relative z-10 grid items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-10 lg:py-28">
        <div className="max-w-xl lg:max-w-none">
          <FadeIn delay={0.05}>
            <p className="eyebrow mb-6">GTU Summer Training Program 2026</p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="heading-display text-white">
              AI-Powered
              <br />
              <span className="text-gradient">Smart Healthcare</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p className="body-lg mt-6 max-w-lg">
              Transforming the future of medicine with artificial intelligence — from
              diagnosis and treatment to patient care and hospital management.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href="#applications" className="gap-2">
                Explore applications
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button href="#technologies" variant="secondary">
                View technologies
              </Button>
            </div>
          </FadeIn>
        </div>

        <FadeIn direction="left" delay={0.15} className="relative">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <img
              src="/images/hero-ai-doctor.webp"
              alt="AI doctor with holographic medical interface in futuristic healthcare setting"
              className="aspect-[5/4] w-full object-cover"
              loading="eager"
              width={1200}
              height={960}
            />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
