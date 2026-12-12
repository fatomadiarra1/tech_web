import { skills } from '../data/skills'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'

export function Skills() {
  return (
    <section id="competences" className="section bg-ink-900/60" aria-labelledby="t-skills">
      <div className="container-x">
        <div id="t-skills"><SectionTitle title="Compétences techniques" lead="Les domaines dans lesquels j’ai été formée et que je mets en pratique." /></div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="glass group h-full rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-glow/40 hover:shadow-[0_0_40px_-12px_rgba(6,182,212,.6)]">
                  <c.icon className="text-cyan-glow transition duration-300 group-hover:scale-110" size={28} aria-hidden />
                  <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">{c.items.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
