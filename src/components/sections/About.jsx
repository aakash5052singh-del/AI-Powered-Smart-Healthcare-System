import FadeIn from '../ui/FadeIn'
import SectionHeading from '../ui/SectionHeading'

const aboutBlocks = [
  {
    title: 'What is Artificial Intelligence?',
    content:
      'AI is the simulation of human intelligence by computer systems — enabling machines to learn, reason, and make decisions across complex domains.',
  },
  {
    title: 'What is AI in Healthcare?',
    content:
      'In healthcare, AI applies intelligent algorithms to medical imaging, diagnostics, drug discovery, and patient monitoring for faster, more accurate care.',
  },
  {
    title: 'Why it matters today',
    content:
      'Rising patient loads and complex diseases demand tools that reduce diagnostic errors and extend quality care to more people, worldwide.',
  },
]

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="About"
          title="Understanding AI in healthcare"
          subtitle="A concise look at how intelligent systems are reshaping modern medicine."
          align="left"
        />

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-0 divide-y divide-border">
            {aboutBlocks.map((block, i) => (
              <FadeIn key={block.title} delay={i * 0.06}>
                <article className="py-8 first:pt-0 last:pb-0">
                  <h3 className="text-lg font-semibold tracking-tight text-white">{block.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{block.content}</p>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn direction="left" delay={0.1} className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border border-border">
              <img
                src="/images/about-healthcare.webp"
                alt="Futuristic smart hospital with advanced AI medical technology"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
                width={800}
                height={1000}
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
