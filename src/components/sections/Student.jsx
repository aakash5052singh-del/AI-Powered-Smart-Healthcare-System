import SectionHeading from '../ui/SectionHeading'
import FadeIn from '../ui/FadeIn'
import { studentInfo } from '../../data/content'

const fields = [
  { label: 'Name', value: studentInfo.name },
  { label: 'Enrollment', value: studentInfo.enrollment },
  { label: 'College', value: studentInfo.college },
  { label: 'Branch', value: `${studentInfo.branch} · Code ${studentInfo.branchCode}` },
  { label: 'Gender', value: studentInfo.gender },
  { label: 'Email', value: studentInfo.email, href: `mailto:${studentInfo.email}` },
  { label: 'Phone', value: studentInfo.phone, href: `tel:${studentInfo.phone}` },
]

export default function Student() {
  return (
    <section id="student" className="section-padding-sm">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Student"
          title="About the developer"
          subtitle="Project developed for GTU Summer Training Program 2026."
        />

        <FadeIn>
          <div className="mx-auto max-w-lg rounded-2xl border border-border bg-surface p-8 sm:p-10">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-muted text-lg font-semibold text-accent">
                AS
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-white">{studentInfo.name}</h3>
                <p className="text-[14px] text-muted">Diploma Engineering · Chemical</p>
              </div>
            </div>

            <dl className="grid gap-4 sm:grid-cols-2">
              {fields.map(({ label, value, href }) => (
                <div key={label}>
                  <dt className="text-[12px] font-medium text-subtle">{label}</dt>
                  <dd className="mt-1 text-[14px] text-white">
                    {href ? (
                      <a href={href} className="transition-colors hover:text-accent">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
