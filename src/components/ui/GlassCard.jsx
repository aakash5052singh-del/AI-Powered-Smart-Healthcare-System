export default function GlassCard({
  children,
  className = '',
  hover = true,
  ...props
}) {
  const classes = [
    'glass-card',
    hover && 'glass-card-hover',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}
