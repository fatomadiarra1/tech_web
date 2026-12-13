import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react'
import { projects } from '../data/projects'
import { ArchDiagram } from './ArchDiagram'

export function ProjectSlider() {
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [openId, setOpenId] = useState<string | null>(null)
  const target = useRef(0) // index visé (source de vérité pour les flèches)
  const programmatic = useRef(false) // vrai pendant un défilement lancé par les boutons
  const timer = useRef<number | undefined>(undefined)
  const n = projects.length

  /** Index de la carte dont le centre est le plus proche du centre du conteneur (mesures relatives au conteneur). */
  const closest = useCallback(() => {
    const el = track.current
    if (!el) return 0
    const t = el.getBoundingClientRect()
    const mid = t.left + t.width / 2
    let best = 0, d = Infinity
    Array.from(el.children).forEach((c, i) => {
      const r = c.getBoundingClientRect()
      const dist = Math.abs(r.left + r.width / 2 - mid)
      if (dist < d) { d = dist; best = i }
    })
    return best
  }, [])

  const goTo = useCallback((i: number) => {
    const el = track.current
    const card = el?.children[i]
    if (!el || !card) return
    const t = el.getBoundingClientRect()
    const c = card.getBoundingClientRect()
    const left = el.scrollLeft + (c.left + c.width / 2) - (t.left + t.width / 2)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    programmatic.current = true
    target.current = i
    setActive(i)
    el.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => { programmatic.current = false }, 700)
  }, [])

  const next = () => goTo((target.current + 1) % n) // boucle
  const prev = () => goTo((target.current - 1 + n) % n)

  // Défilement manuel (doigt, molette, clavier) : met à jour la carte active
  useEffect(() => {
    const el = track.current
    if (!el) return
    let raf = 0
    const sync = () => { const b = closest(); target.current = b; setActive(b) }
    const on = () => {
      if (programmatic.current) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(sync)
    }
    el.addEventListener('scroll', on, { passive: true })
    sync()
    return () => { el.removeEventListener('scroll', on); cancelAnimationFrame(raf); window.clearTimeout(timer.current) }
  }, [closest])

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next() }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
    else if (e.key === 'Home') { e.preventDefault(); goTo(0) }
    else if (e.key === 'End') { e.preventDefault(); goTo(n - 1) }
  }

  return (
    <div role="region" aria-roledescription="carrousel" aria-label="Projets techniques" onKeyDown={onKey}>
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Liste des projets. Utilisez les flèches gauche et droite pour naviguer."
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto px-[calc(50%-42.5vw)] py-8 [--cw:85vw] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-glow sm:mx-0 sm:px-[calc(50%-210px)] sm:[--cw:420px]"
      >
        {projects.map((p, i) => {
          const isActive = i === active
          const open = openId === p.slug
          return (
            <li
              key={p.slug}
              aria-roledescription="diapositive"
              aria-label={`${i + 1} sur ${n}`}
              className={`glass w-[var(--cw)] shrink-0 snap-center overflow-hidden rounded-3xl transition duration-500 ${isActive ? 'scale-100 border-cyan-glow/40 opacity-100 shadow-[0_20px_60px_-20px_rgba(37,99,235,.7)]' : 'scale-[.93] opacity-60'}`}
            >
              <div className="flex h-full flex-col">
                <div className="bg-gradient-to-br from-ink-800 to-ink-900 p-5">
                  <ArchDiagram nodes={p.architecture} compact />
                  <p className="mt-3 text-[11px] text-mist">Schéma de principe</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{p.short}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                  {open && (
                    <ul id={`obj-${p.slug}`} className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-300">
                      {p.objectives.map((o) => <li key={o}>{o}</li>)}
                    </ul>
                  )}
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <Link to={`/projets/${p.slug}`} className="btn btn-primary !px-5 !py-2.5" tabIndex={isActive ? 0 : -1}>Voir le projet</Link>
                    <button className="btn btn-ghost !px-5 !py-2.5" aria-expanded={open} aria-controls={`obj-${p.slug}`} onClick={() => setOpenId(open ? null : p.slug)} tabIndex={isActive ? 0 : -1}>
                      Voir les détails <ChevronDown size={16} aria-hidden className={`transition ${open ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <div className="mt-2 flex items-center justify-center gap-5">
        <button className="btn btn-ghost !p-3" onClick={prev} aria-label="Projet précédent"><ChevronLeft size={18} /></button>
        <div className="flex gap-2" role="group" aria-label="Choisir un projet">
          {projects.map((p, i) => (
            <button key={p.slug} onClick={() => goTo(i)} aria-label={`Aller au projet ${i + 1} : ${p.title}`} aria-current={i === active} className={`h-2.5 rounded-full transition-all ${i === active ? 'w-8 bg-cyan-glow' : 'w-2.5 bg-white/25 hover:bg-white/50'}`} />
          ))}
        </div>
        <button className="btn btn-ghost !p-3" onClick={next} aria-label="Projet suivant"><ChevronRight size={18} /></button>
      </div>
      <p className="sr-only" aria-live="polite">Projet {active + 1} sur {n} : {projects[active]?.title}</p>
    </div>
  )
}
