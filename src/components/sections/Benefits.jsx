import * as Icons from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { StaggerContainer, StaggerItem } from '../ui/FadeIn'
import { benefits } from '../../data/content'

export default function Benefits() {
  return (
    <section id="benefits" className="section-padding border-t border-border">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Benefits"
          title="Measurable outcomes"
          subtitle="How AI delivers value across the healthcare ecosystem."
        />

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item) => {
            const Icon = Icons[item.icon]
            return (
              <StaggerItem key={item.title}>
                <article className="h-full rounded-2xl border border-border p-6 transition-[border-color] duration-200 hover:border-border-hover">
                  <Icon className="mb-4 h-5 w-5 text-accent" aria-hidden="true" strokeWidth={1.5} />
                  <h3 className="text-[15px] font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{item.description}</p>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
