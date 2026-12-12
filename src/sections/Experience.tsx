import { Briefcase } from 'lucide-react'
import { experiences } from '../data/timeline'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'

export function Experience() {
  return (
    <section id="experience" className="section bg-ink-900/60" aria-labelledby="t-exp">
      <div className="container-x">
        <div id="t-exp"><SectionTitle title="Expériences professionnelles" /></div>
        <ol className="relative ml-4 border-l border-cyan-glow/30">
          {experiences.map((e, i) => (
            <li key={e.role + e.period} className="mb-10 ml-8 last:mb-0">
              <span className="absolute -left-[17px] grid h-8 w-8 place-items-center rounded-full border border-cyan-glow/50 bg-ink-950 text-cyan-glow" aria-hidden><Briefcase size={15} /></span>
              <Reveal delay={i * 0.1}>
                <article className="glass rounded-2xl p-6">
                  <p className="text-sm font-medium text-cyan-glow">{e.period}</p>
                  <h3 className="mt-1 text-lg font-bold">{e.role}</h3>
                  <p className="text-sm text-mist">{e.org} · {e.place}</p>
                  <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-sm text-slate-300 sm:grid-cols-2">
                    {e.missions.map((m) => <li key={m} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" aria-hidden />{m}</li>)}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
