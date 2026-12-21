import { profile } from '../data/profile'
import { PhotoFrame } from '../components/PhotoFrame'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'
import { CvButton } from '../components/CvButton'

export function About() {
  return (
    <section id="apropos" className="section" aria-labelledby="t-apropos">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal><PhotoFrame /></Reveal>
        <div>
          <Reveal><div id="t-apropos"><SectionTitle title="À propos" /></div></Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 leading-relaxed text-slate-300">
              <p><strong className="text-snow">Profil.</strong> {profile.intro}</p>
              <p><strong className="text-snow">Parcours.</strong> Titulaire d’une Licence en Maintenance des Réseaux et Télécommunications obtenue au CEFIB en 2024 (après un DUT en 2023), j’ai une expérience professionnelle au sein du service d’identification des cartes SIM de TELECEL-MALI. Cette fonction m’a familiarisé avec le contrôle des dossiers, l’application de procédures et la confidentialité des données clients.</p>
              <p><strong className="text-snow">Domaines d’intérêt.</strong> {profile.domains.join(', ')}.</p>
              <p><strong className="text-snow">Objectifs professionnels.</strong> {profile.objective}</p>
            </div>
            <div className="mt-8"><CvButton className="btn-primary" /></div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
