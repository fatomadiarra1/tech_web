import { ProjectSlider } from '../components/ProjectSlider'
import { SectionTitle } from '../components/SectionTitle'
import { Reveal } from '../components/Reveal'

export function Projects() {
  return (
    <section id="projets" className="section overflow-hidden" aria-labelledby="t-projets">
      <div className="container-x">
        <div id="t-projets"><SectionTitle title="Mes projets techniques" lead="Réalisations menées dans le cadre de ma formation en réseaux, systèmes et télécommunications." /></div>
      </div>
      <Reveal><div className="container-x"><ProjectSlider /></div></Reveal>
    </section>
  )
}
