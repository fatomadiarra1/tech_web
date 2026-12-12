import { Award, GraduationCap } from 'lucide-react'
import { formations, certifications, type Credential } from '../data/timeline'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'

function Column({ title, items }: { title: string; items: Credential[] }) {
  return (
    <div>
      <h3 className="mb-6 text-xl font-bold">{title}</h3>
      <ol className="relative ml-4 border-l border-electric/40">
        {items.map((c, i) => (
          <li key={c.title} className="mb-6 ml-8 last:mb-0">
            <span className="absolute -left-[17px] grid h-8 w-8 place-items-center rounded-full border border-electric/60 bg-ink-950 text-sky-300" aria-hidden>
              {c.kind === 'formation' ? <GraduationCap size={15} /> : <Award size={15} />}
            </span>
            <Reveal delay={i * 0.08}>
              <article className="glass rounded-xl p-5">
                <p className="text-sm font-medium text-cyan-glow">{c.period}{c.current && <span className="ml-2 rounded-full bg-cyan-glow/15 px-2 py-0.5 text-xs">en cours</span>}</p>
                <h4 className="mt-1 font-semibold">{c.title}</h4>
                <p className="text-sm text-mist">{c.org}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Education() {
  return (
    <section id="formation" className="section" aria-labelledby="t-edu">
      <div className="container-x">
        <div id="t-edu"><SectionTitle title="Formations et certifications" /></div>
        <div className="grid gap-14 lg:grid-cols-2">
          <Column title="Formations" items={formations} />
          <Column title="Certifications" items={certifications} />
        </div>
      </div>
    </section>
  )
}
