import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  ['À propos', '/#apropos'], ['Compétences', '/#competences'], ['Projets', '/#projets'],
  ['Expérience', '/#experience'], ['Formation', '/#formation'], ['Contact', '/#contact'],
] as const

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${scrolled || open ? 'border-b border-white/10 bg-ink-950/80 backdrop-blur-lg' : 'border-b border-transparent'}`}>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Navigation principale">
        <Link to="/" className="flex items-center gap-2 font-extrabold" aria-label="Accueil – Fatoma Diarra">
          <span className="text-gradient grid h-9 w-9 place-items-center rounded-lg border border-cyan-glow/40 text-sm">FD</span>
          <span className="hidden sm:inline">Fatoma Diarra</span>
        </Link>
        <ul className="hidden items-center gap-7 text-sm text-mist md:flex">
          {links.map(([l, h]) => (<li key={h}><Link className="transition hover:text-snow" to={h}>{l}</Link></li>))}
        </ul>
        <button className="rounded-lg p-2 md:hidden" aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul id="menu-mobile" className="container-x flex flex-col gap-1 pb-4 md:hidden">
          {links.map(([l, h]) => (<li key={h}><Link onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-mist hover:bg-white/5 hover:text-snow" to={h}>{l}</Link></li>))}
        </ul>
      )}
    </header>
  )
}
