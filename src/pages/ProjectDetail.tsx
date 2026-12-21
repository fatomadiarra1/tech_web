import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Github, ImagePlus } from 'lucide-react'
import { projects } from '../data/projects'
import { ArchDiagram } from '../components/ArchDiagram'
import { useEffect } from 'react'

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (<section className="glass rounded-2xl p-6 sm:p-8"><h2 className="mb-4 text-xl font-bold">{title}</h2>{children}</section>)
}
const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2 text-slate-300">{items.map((i) => <li key={i} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-glow" aria-hidden />{i}</li>)}</ul>
)

export default function ProjectDetail() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  useEffect(() => {
    if (p) document.title = `${p.title} | Fatoma Diarra – Réseaux & Télécommunications`
    return () => { document.title = 'Fatoma Diarra | Réseaux & Télécommunications – Systèmes & Cybersécurité' }
  }, [p])
  if (!p) return <Navigate to="/" replace />
  return (
    <article className="bg-tech min-h-screen pb-24 pt-28">
      <div className="container-x max-w-4xl">
        <Link to="/#projets" className="inline-flex items-center gap-2 text-sm text-mist hover:text-snow"><ArrowLeft size={16} aria-hidden /> Retour aux projets</Link>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-lg text-mist">{p.short}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies utilisées">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        {p.repoUrl && <a className="btn btn-ghost mt-6" href={p.repoUrl} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden /> Code sur GitHub</a>}
        <div className="mt-10 space-y-6">
          <Block title="Présentation"><p className="text-slate-300">{p.short}</p></Block>
          <Block title="Objectifs"><List items={p.objectives} /></Block>
          <Block title="Architecture générale"><ArchDiagram nodes={p.architecture} /><p className="mt-3 text-xs text-mist">Schéma de principe indicatif.</p></Block>
          <Block title="Technologies utilisées"><List items={p.tech} /></Block>
          <Block title="Travaux pratiques et démarche"><List items={p.work} /><p className="mt-4 text-sm text-mist">Cette fiche décrit un travail de formation ou de laboratoire. Les captures, configurations détaillées et résultats mesurés seront ajoutés lorsqu’ils seront disponibles.</p></Block>
          <Block title="Captures d’écran">
            {p.screenshots.length ? (
              <div className="grid gap-4 sm:grid-cols-2">{p.screenshots.map((s) => <img key={s} src={s} alt={`Capture d'écran – ${p.title}`} loading="lazy" decoding="async" className="rounded-xl border border-white/10" />)}</div>
            ) : (
              <div className="flex items-center gap-3 rounded-xl border border-dashed border-white/20 p-6 text-sm text-mist"><ImagePlus aria-hidden /> Captures à ajouter dans <code className="text-cyan-glow">public/images/projets/</code> puis à référencer dans <code className="text-cyan-glow">src/data/projects.ts</code>.</div>
            )}
          </Block>
          <Block title="Résultats et enseignements"><List items={p.outcomes} /></Block>
        </div>
      </div>
    </article>
  )
}
