import { useRef, useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone, Linkedin, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { profile } from '../data/profile'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok' } | { kind: 'error'; message: string }
const field = 'mt-2 w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-snow placeholder:text-slate-500 focus:border-cyan-glow focus:outline-none focus:ring-2 focus:ring-cyan-glow/40'

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const started = useRef(Date.now())

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const payload = {
      name: String(fd.get('name') ?? ''), email: String(fd.get('email') ?? ''),
      subject: String(fd.get('subject') ?? ''), message: String(fd.get('message') ?? ''),
      website: String(fd.get('website') ?? ''), elapsed: Date.now() - started.current,
    }
    setStatus({ kind: 'sending' })
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (r.ok) { setStatus({ kind: 'ok' }); form.reset(); started.current = Date.now(); return }
      const j = (await r.json().catch(() => null)) as { error?: string } | null
      setStatus({ kind: 'error', message: j?.error ?? "L'envoi a échoué. Réessayez ou écrivez-moi directement par email." })
    } catch {
      setStatus({ kind: 'error', message: 'Connexion impossible. Réessayez ou écrivez-moi directement par email.' })
    }
  }

  const info = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    ...profile.phones.map((p) => ({ icon: Phone, label: p, href: `tel:${p.replace(/\s/g, '')}` })),
    { icon: Linkedin, label: `LinkedIn · ${profile.linkedin.label}`, href: profile.linkedin.url },
    { icon: MapPin, label: profile.location, href: undefined },
  ]

  return (
    <section id="contact" className="section bg-ink-900/60" aria-labelledby="t-contact">
      <div className="container-x">
        <div id="t-contact"><SectionTitle title="Contact" lead="Une opportunité, une question, un projet ? Écrivez-moi." /></div>
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <ul className="space-y-4">
              {info.map((i) => (
                <li key={i.label}>
                  {i.href ? (
                    <a href={i.href} {...(i.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="glass flex items-center gap-4 rounded-xl p-4 transition hover:border-cyan-glow/40">
                      <i.icon className="text-cyan-glow" size={20} aria-hidden /><span className="break-all">{i.label}</span>
                    </a>
                  ) : (
                    <div className="glass flex items-center gap-4 rounded-xl p-4"><i.icon className="text-cyan-glow" size={20} aria-hidden />{i.label}</div>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="glass space-y-5 rounded-2xl p-6 sm:p-8" aria-label="Formulaire de contact">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium">Nom<input className={field} name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
                <label className="block text-sm font-medium">Email<input className={field} type="email" name="email" required maxLength={254} autoComplete="email" /></label>
              </div>
              <label className="block text-sm font-medium">Objet<input className={field} name="subject" required minLength={3} maxLength={150} /></label>
              <label className="block text-sm font-medium">Message<textarea className={`${field} min-h-36 resize-y`} name="message" required minLength={10} maxLength={5000} /></label>
              {/* Champ piège anti-spam : invisible pour les humains */}
              <div className="absolute -left-[9999px]" aria-hidden="true"><label>Ne pas remplir<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <button className="btn btn-primary w-full sm:w-auto" type="submit" disabled={status.kind === 'sending'}>
                <Send size={16} aria-hidden /> {status.kind === 'sending' ? 'Envoi en cours…' : 'Envoyer'}
              </button>
              <div role="status" aria-live="polite" className="min-h-6 text-sm">
                {status.kind === 'ok' && <p className="flex items-center gap-2 text-emerald-300"><CheckCircle2 size={18} aria-hidden /> Message envoyé. Merci, je vous réponds rapidement.</p>}
                {status.kind === 'error' && <p className="flex items-center gap-2 text-red-300"><AlertCircle size={18} aria-hidden /> {status.message}</p>}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
