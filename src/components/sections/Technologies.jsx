import * as Icons from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { StaggerContainer, StaggerItem } from '../ui/FadeIn'
import { technologies } from '../../data/technologies'

export default function Technologies() {
  return (
    <section id="technologies" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Technologies"
          title="Core AI technologies"
          subtitle="The foundational systems powering healthcare innovation."
        />

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech) => {
            const Icon = Icons[tech.icon]
            return (
              <StaggerItem key={tech.title}>
                <article className="glass-card glass-card-hover h-full p-7">
                  <Icon className="mb-5 h-5 w-5 text-accent" aria-hidden="true" strokeWidth={1.5} />
                  <h3 className="text-[15px] font-semibold text-white">{tech.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{tech.description}</p>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
