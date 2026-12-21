import { ProjectSlider } from '../components/ProjectSlider'
import { SectionTitle } from '../components/SectionTitle'
import { Reveal } from '../components/Reveal'

export function Projects() {
  return (
    <section id="projets" className="section overflow-hidden" aria-labelledby="t-projets">
      <div className="container-x">
        <div id="t-projets"><SectionTitle title="Mes projets techniques" lead="Sélection de travaux pratiques et de laboratoires en réseaux, systèmes et télécommunications. Les schémas présentés sont des architectures de principe ; les captures et résultats seront ajoutés au fur et à mesure des validations." /></div>
      </div>
      <Reveal><div className="container-x"><ProjectSlider /></div></Reveal>
    </section>
  )
}
