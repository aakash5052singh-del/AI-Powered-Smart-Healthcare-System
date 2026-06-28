import FadeIn from '../ui/FadeIn'
import SectionHeading from '../ui/SectionHeading'
import { workflowSteps } from '../../data/content'

export default function Workflow() {
  return (
    <section id="workflow" className="section-padding-sm">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Process"
          title="Project workflow"
          subtitle="From initial research to the final presentation."
        />

        <FadeIn>
          <div className="relative">
            <div className="absolute left-0 right-0 top-5 hidden h-px bg-border lg:block" aria-hidden="true" />

            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8">
              {workflowSteps.map((step, i) => (
                <li key={step} className="relative text-center lg:text-left">
                  <div className="relative z-10 mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-navy-950 text-[13px] font-medium text-white lg:mx-0">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <p className="text-[14px] font-medium leading-snug text-white">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
