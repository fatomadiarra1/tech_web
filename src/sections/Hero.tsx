import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Cpu, Network, ShieldCheck } from 'lucide-react'
import { profile } from '../data/profile'
import { PhotoFrame } from '../components/PhotoFrame'
import { CvButton } from '../components/CvButton'

export function Hero() {
  const reduce = useReducedMotion()
  const item = (d: number) => ({ initial: reduce ? false : { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: 'easeOut' } }) as const
  return (
    <section className="bg-tech relative flex min-h-[100svh] items-center pb-16 pt-28" aria-labelledby="hero-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <motion.p {...item(0.1)} className="text-sm font-medium text-cyan-glow">Réseaux & télécommunications · Bamako, Mali</motion.p>
          <motion.h1 {...item(0.2)} id="hero-title" className="mt-4 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">FATOMA</span> DIARRA
          </motion.h1>
          <motion.p {...item(0.35)} className="mt-4 text-lg font-semibold text-slate-200 sm:text-xl">Réseaux &amp; Télécommunications | Systèmes &amp; Cybersécurité</motion.p>
          <motion.p {...item(0.5)} className="mt-5 max-w-xl leading-relaxed text-mist">{profile.intro}</motion.p>
          <motion.p {...item(0.6)} className="mt-4 max-w-xl border-l-2 border-cyan-glow/60 pl-4 text-sm italic text-slate-300">« {profile.slogan} »</motion.p>
          <motion.div {...item(0.75)} className="mt-8 flex flex-wrap gap-3">
            <Link to="/#projets" className="btn btn-primary">Voir mes projets</Link>
            <Link to="/#contact" className="btn btn-ghost">Me contacter</Link>
            <CvButton />
          </motion.div>
        </div>
        <motion.div initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3 }} className="relative">
          <PhotoFrame priority />
          <span className="glass float absolute -left-2 top-10 hidden rounded-xl p-3 text-cyan-glow sm:block" aria-hidden><Network size={22} /></span>
          <span className="glass float absolute -right-2 top-1/2 hidden rounded-xl p-3 text-sky-400 [animation-delay:1.5s] sm:block" aria-hidden><ShieldCheck size={22} /></span>
          <span className="glass float absolute bottom-10 -left-4 hidden rounded-xl p-3 text-electric [animation-delay:3s] sm:block" aria-hidden><Cpu size={22} /></span>
        </motion.div>
      </div>
    </section>
  )
}
