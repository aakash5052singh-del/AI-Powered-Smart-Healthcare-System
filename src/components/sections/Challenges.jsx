import SectionHeading from '../ui/SectionHeading'
import { StaggerContainer, StaggerItem } from '../ui/FadeIn'
import { challenges } from '../../data/content'

export default function Challenges() {
  return (
    <section id="challenges" className="section-padding-sm border-y border-border bg-surface/50">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Considerations"
          title="Challenges ahead"
          subtitle="Responsible adoption requires addressing these critical hurdles."
        />

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map((item, i) => (
            <StaggerItem key={item.title}>
              <article className="h-full rounded-2xl border border-border p-6">
                <span className="text-[13px] font-medium tabular-nums text-subtle">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-[15px] font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{item.description}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
