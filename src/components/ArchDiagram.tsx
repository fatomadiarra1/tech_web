/** Schéma de principe : chaîne de composants. Indicatif — ce n'est pas une capture d'écran. */
export function ArchDiagram({ nodes, compact = false }: { nodes: string[]; compact?: boolean }) {
  return (
    <ol className={`flex ${compact ? 'flex-row items-center gap-1.5' : 'flex-col items-stretch gap-2 sm:flex-row sm:items-center'}`} aria-label="Schéma de principe">
      {nodes.map((n, i) => (
        <li key={n} className={`flex ${compact ? 'flex-1 items-center gap-1.5' : 'flex-1 flex-col items-stretch gap-2 sm:flex-row sm:items-center'}`}>
          <span className={`flex-1 rounded-lg border border-cyan-glow/30 bg-ink-900/80 text-center font-medium text-sky-100 ${compact ? 'px-1.5 py-2 text-[10px] leading-tight' : 'px-3 py-4 text-sm'}`}>{n}</span>
          {i < nodes.length - 1 && <span aria-hidden className={`text-cyan-glow ${compact ? 'text-xs' : 'self-center text-lg sm:rotate-0 rotate-90'}`}>→</span>}
        </li>
      ))}
    </ol>
  )
}
