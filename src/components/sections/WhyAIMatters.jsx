import * as Icons from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { StaggerContainer, StaggerItem } from '../ui/FadeIn'
import { whyAIMatters } from '../../data/content'

export default function WhyAIMatters() {
  return (
    <section className="section-padding-sm border-y border-border bg-surface/50">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Impact"
          title="Why AI matters"
          subtitle="Six advantages driving adoption across clinical and operational workflows."
        />

        <StaggerContainer className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {whyAIMatters.map((item) => {
            const Icon = Icons[item.icon]
            return (
              <StaggerItem key={item.title}>
                <div className="group h-full bg-navy-950 p-7 transition-colors duration-200 hover:bg-surface">
                  <Icon className="mb-5 h-5 w-5 text-accent" aria-hidden="true" strokeWidth={1.5} />
                  <h3 className="text-[15px] font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{item.description}</p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
