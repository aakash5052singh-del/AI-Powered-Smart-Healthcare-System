export default function AmbientBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/[0.04] blur-[120px]" />
      <div className="absolute -right-48 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-600/[0.03] blur-[100px]" />
    </div>
  )
}
