import SectionHeading from '../ui/SectionHeading'
import { StaggerContainer, StaggerItem } from '../ui/FadeIn'
import { applications } from '../../data/applications'

const layoutClasses = [
  'sm:col-span-2 sm:row-span-2',
  '',
  '',
  'sm:col-span-2',
  '',
  '',
  '',
  '',
  '',
  'sm:col-span-2',
]

export default function Applications() {
  return (
    <section id="applications" className="section-padding border-t border-border">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Applications"
          title="Real-world applications"
          subtitle="Where AI is already making a measurable difference in healthcare."
        />

        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {applications.map((app, i) => (
            <StaggerItem
              key={app.title}
              className={layoutClasses[i] ?? ''}
            >
              <article className="group relative flex h-full min-h-[240px] flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color] duration-200 hover:border-border-hover">
                <div className="relative flex-1 overflow-hidden">
                  <img
                    src={app.image}
                    alt={`${app.title} — AI healthcare application`}
                    className="h-full min-h-[140px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-[15px] font-semibold text-white">{app.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted line-clamp-2">
                    {app.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
