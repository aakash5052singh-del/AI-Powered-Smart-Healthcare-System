import FadeIn from './FadeIn'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
  size = 'default',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'
  const maxWidth = align === 'center' ? 'max-w-2xl' : 'max-w-xl'

  return (
    <FadeIn className={`mb-14 md:mb-20 ${maxWidth} ${alignClass} ${className}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className={size === 'large' ? 'heading-display' : 'heading-section text-white'}>
        {title}
      </h2>
      {subtitle && <p className="body-lg mt-5">{subtitle}</p>}
    </FadeIn>
  )
}
