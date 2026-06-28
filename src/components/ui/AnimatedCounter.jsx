import { useAnimatedCounter } from '../../hooks/useAnimatedCounter'

export default function AnimatedCounter({ value, suffix = '', label, duration = 1800 }) {
  const isNumeric = typeof value === 'number'
  const [ref, display] = useAnimatedCounter(isNumeric ? value : 0, duration, suffix)

  return (
    <div ref={ref} className="text-center md:text-left">
      <div
        className="text-4xl font-semibold tracking-tight text-white sm:text-5xl"
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {isNumeric ? display : value}
      </div>
      <p className="mt-2 text-[14px] leading-snug text-muted">{label}</p>
    </div>
  )
}
