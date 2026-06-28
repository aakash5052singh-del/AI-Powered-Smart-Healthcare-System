import SectionHeading from '../ui/SectionHeading'
import FadeIn from '../ui/FadeIn'
import { StaggerContainer, StaggerItem } from '../ui/FadeIn'
import { futureTopics } from '../../data/future'

export default function Future() {
  const [featured, ...rest] = futureTopics

  return (
    <section id="future" className="section-padding">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Future"
          title="The next era of medicine"
          subtitle="Emerging technologies shaping healthcare over the coming decades."
        />

        <FadeIn>
          <article className="group mb-5 overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color] duration-200 hover:border-border-hover md:grid md:grid-cols-2">
            <div className="aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[320px]">
              <img
                src={featured.image}
                alt={`${featured.title} — future of AI healthcare`}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <h3 className="text-xl font-semibold tracking-tight text-white">{featured.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{featured.description}</p>
            </div>
          </article>
        </FadeIn>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((topic) => (
            <StaggerItem key={topic.title}>
              <article className="group h-full overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color] duration-200 hover:border-border-hover">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={topic.image}
                    alt={`${topic.title} — future of AI healthcare`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[15px] font-semibold text-white">{topic.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{topic.description}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
