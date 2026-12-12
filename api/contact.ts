// Types minimaux de la requête/réponse Vercel (évite la dépendance lourde @vercel/node)
interface VercelRequest { method?: string; headers: Record<string, string | string[] | undefined>; body?: unknown }
interface VercelResponse { setHeader(k: string, v: string): void; status(c: number): VercelResponse; json(b: unknown): VercelResponse }

// ---------- Validation (exportée pour les tests) ----------
export interface ContactInput { name: string; email: string; subject: string; message: string }
const EMAIL_RE = /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[^\s@<>"',;:]{2,}$/
// eslint-disable-next-line no-control-regex
const CTRL_RE = /[\u0000-\u001f\u007f]/

export function validate(body: unknown): { ok: true; data: ContactInput } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Requête invalide.' }
  const b = body as Record<string, unknown>
  const s = (k: string) => (typeof b[k] === 'string' ? (b[k] as string).trim() : '')
  const name = s('name'), email = s('email'), subject = s('subject'), message = s('message')
  if (name.length < 2 || name.length > 100) return { ok: false, error: 'Nom invalide.' }
  if (email.length > 254 || !EMAIL_RE.test(email)) return { ok: false, error: 'Adresse email invalide.' }
  if (subject.length < 3 || subject.length > 150) return { ok: false, error: 'Objet invalide.' }
  if (message.length < 10 || message.length > 5000) return { ok: false, error: 'Message trop court ou trop long.' }
  // Interdit les retours à la ligne / caractères de contrôle dans les champs d'en-tête (injection d'en-têtes)
  if ([name, email, subject].some((v) => CTRL_RE.test(v))) return { ok: false, error: 'Caractères non autorisés.' }
  return { ok: true, data: { name, email, subject, message } }
}

export function escapeHtml(v: string): string {
  return v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
}

// ---------- Limitation de débit (meilleur effort, en mémoire d'instance) ----------
const hits = new Map<string, number[]>()
export function rateLimited(ip: string, now = Date.now(), max = 5, windowMs = 10 * 60 * 1000): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > max
}

export function originAllowed(origin: string | undefined, allowed: string[]): boolean {
  return !!origin && allowed.includes(origin)
}

// ---------- Handler ----------
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Méthode non autorisée.' })
  }
  const allowed = (process.env.ALLOWED_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean)
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : undefined
  if (!originAllowed(origin, allowed)) return res.status(403).json({ error: 'Origine non autorisée.' })
  if (!String(req.headers['content-type'] ?? '').includes('application/json')) {
    return res.status(415).json({ error: 'Type de contenu non supporté.' })
  }
  const fwd = req.headers['x-forwarded-for']
  const ip = (Array.isArray(fwd) ? fwd[0] : fwd)?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(ip)) return res.status(429).json({ error: 'Trop de tentatives. Réessayez plus tard.' })

  const body = req.body as Record<string, unknown> | undefined
  // Anti-spam : champ piège rempli ou envoi trop rapide => on répond « ok » sans rien envoyer
  if ((typeof body?.website === 'string' && body.website !== '') || Number(body?.elapsed ?? 0) < 2500) {
    return res.status(200).json({ ok: true })
  }
  const v = validate(body)
  if (!v.ok) return res.status(400).json({ error: v.error })

  const key = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  if (!key || !to) {
    console.error('contact: configuration serveur incomplète')
    return res.status(503).json({ error: "Service d'envoi indisponible." })
  }
  const { name, email, subject, message } = v.data
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html: `<p><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
      }),
    })
    if (!r.ok) {
      console.error('contact: échec fournisseur email, statut', r.status)
      return res.status(502).json({ error: "L'envoi a échoué." })
    }
    return res.status(200).json({ ok: true })
  } catch {
    console.error('contact: erreur réseau fournisseur email')
    return res.status(502).json({ error: "L'envoi a échoué." })
  }
}
