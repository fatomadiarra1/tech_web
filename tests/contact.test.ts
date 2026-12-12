import assert from 'node:assert/strict'
import handler, { validate, escapeHtml, rateLimited, originAllowed } from '../api/contact.ts'

let n = 0
const t = (name: string, fn: () => void | Promise<void>) => Promise.resolve(fn()).then(() => console.log('✔', name, ++n))

const good = { name: 'Awa Traoré', email: 'awa@example.com', subject: 'Opportunité', message: 'Bonjour, ceci est un message valide.' }

function mock(method: string, body: unknown, headers: Record<string, string> = {}) {
  const out: { status?: number; json?: unknown } = {}
  const res: any = { setHeader() {}, status(c: number) { out.status = c; return res }, json(j: unknown) { out.json = j; return res } }
  const req: any = { method, body, headers: { origin: 'https://ok.test', 'content-type': 'application/json', 'x-forwarded-for': '1.2.3.' + Math.floor(Math.random() * 250), ...headers } }
  return { req, res, out }
}

process.env.ALLOWED_ORIGINS = 'https://ok.test'
delete process.env.RESEND_API_KEY

await t('validation : entrée correcte acceptée', () => assert.equal(validate(good).ok, true))
await t('validation : email invalide refusé', () => assert.equal(validate({ ...good, email: 'x@y' }).ok, false))
await t('validation : injection CRLF dans objet refusée', () => assert.equal(validate({ ...good, subject: 'a\r\nBcc: x@evil.com' }).ok, false))
await t('validation : types non-string refusés', () => assert.equal(validate({ ...good, name: { $ne: 1 } }).ok, false))
await t('validation : message trop long refusé', () => assert.equal(validate({ ...good, message: 'a'.repeat(5001) }).ok, false))
await t('échappement HTML', () => assert.equal(escapeHtml('<script>"&'), '&lt;script&gt;&quot;&amp;'))
await t('rate limit : 6e requête bloquée', () => { const ip = 'rl'; let last = false; for (let i = 0; i < 6; i++) last = rateLimited(ip, 1000 + i); assert.equal(last, true) })
await t('origine : refus si absente ou inconnue', () => { assert.equal(originAllowed(undefined, ['a']), false); assert.equal(originAllowed('https://evil.test', ['https://ok.test']), false) })
await t('handler : GET => 405', async () => { const m = mock('GET', {}); await handler(m.req, m.res); assert.equal(m.out.status, 405) })
await t('handler : origine étrangère => 403', async () => { const m = mock('POST', good, { origin: 'https://evil.test' }); await handler(m.req, m.res); assert.equal(m.out.status, 403) })
await t('handler : mauvais content-type => 415', async () => { const m = mock('POST', good, { 'content-type': 'text/plain' }); await handler(m.req, m.res); assert.equal(m.out.status, 415) })
await t('handler : honeypot => 200 sans envoi', async () => { const m = mock('POST', { ...good, website: 'spam', elapsed: 9000 }); await handler(m.req, m.res); assert.equal(m.out.status, 200) })
await t('handler : entrée invalide => 400', async () => { const m = mock('POST', { ...good, email: 'nope', website: '', elapsed: 9000 }); await handler(m.req, m.res); assert.equal(m.out.status, 400) })
await t('handler : valide mais clé absente => 503 (sans fuite)', async () => { const m = mock('POST', { ...good, website: '', elapsed: 9000 }); await handler(m.req, m.res); assert.equal(m.out.status, 503) })
console.log(`\n${n} tests réussis`)
