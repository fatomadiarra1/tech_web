export function SectionTitle({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="mb-12 max-w-2xl">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-electric to-cyan-glow" aria-hidden />
      {lead && <p className="mt-5 text-mist">{lead}</p>}
    </header>
  )
}
