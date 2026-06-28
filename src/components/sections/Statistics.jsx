import SectionHeading from '../ui/SectionHeading'
import AnimatedCounter from '../ui/AnimatedCounter'
import FadeIn from '../ui/FadeIn'
import { statistics } from '../../data/content'

export default function Statistics() {
  return (
    <section className="section-padding-sm border-t border-border">
      <div className="container-custom">
        <SectionHeading
          eyebrow="By the numbers"
          title="Impact at scale"
          subtitle="Key metrics illustrating AI's role in modern healthcare."
        />

        <FadeIn>
          <div className="grid gap-10 rounded-2xl border border-border p-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:p-10">
            {statistics.map((stat, i) => (
              <div
                key={stat.label}
                className={`${i > 0 ? 'lg:border-l lg:border-border lg:px-8' : ''}`}
              >
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix ?? ''}
                  label={stat.label}
                />
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
