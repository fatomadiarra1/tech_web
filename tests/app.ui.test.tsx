import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, within, waitFor, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App'

const errors: unknown[] = []
beforeEach(() => {
  cleanup(); errors.length = 0
  vi.spyOn(console, 'error').mockImplementation((...a) => { errors.push(a) })
  // CV absent par défaut : le serveur renverrait du HTML
  vi.stubGlobal('fetch', vi.fn(async () => new Response('<html>', { status: 200, headers: { 'content-type': 'text/html' } })))
})
const mount = (path = '/') => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)

describe('Accueil', () => {
  it('affiche identité, sections et aucune erreur console', async () => {
    mount()
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/FATOMA\s*DIARRA/)
    for (const id of ['apropos', 'competences', 'projets', 'experience', 'formation', 'contact']) expect(document.getElementById(id), id).toBeTruthy()
    expect(screen.getAllByText(/TELECEL-MALI/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Licence/).length).toBeGreaterThan(0)
    expect(screen.getByText(/JNC/)).toBeTruthy()
    expect(errors).toEqual([])
  })
  it('CV : bouton désactivé tant que le PDF est absent, lien si présent', async () => {
    mount()
    await waitFor(() => expect(screen.getAllByText(/CV bientôt disponible/).length).toBeGreaterThan(0))
    cleanup()
    vi.stubGlobal('fetch', vi.fn(async () => new Response('%PDF', { status: 200, headers: { 'content-type': 'application/pdf' } })))
    mount()
    await waitFor(() => expect(screen.getAllByRole('link', { name: /Télécharger mon CV/ })[0]?.getAttribute('href')).toBe('/documents/CV-Fatoma-Diarra.pdf'))
  })
  it('photo absente => emplacement élégant (FD)', async () => {
    mount()
    const imgs = screen.getAllByAltText(/Portrait professionnel/)
    imgs.forEach((i) => i.dispatchEvent(new Event('error')))
    await waitFor(() => expect(screen.getAllByText(/public\/images\/fatoma-diarra\.jpg/).length).toBeGreaterThan(0))
  })
})

describe('Slider de projets', () => {
  it('4 projets, points de pagination, boutons, détails dépliables', async () => {
    mount()
    const region = screen.getByRole('region', { name: 'Projets techniques' })
    expect(within(region).getAllByRole('listitem', { name: /sur 4/ })).toHaveLength(4)
    expect(within(region).getByRole('button', { name: /Projet précédent/ })).toBeTruthy()
    expect(within(region).getByRole('button', { name: /Projet suivant/ })).toBeTruthy()
    expect(within(region).getAllByRole('button', { name: /Aller au projet/ })).toHaveLength(4)
    const detail = within(region).getAllByRole('button', { name: /Voir les détails/ })[0]!
    expect(detail.getAttribute('aria-expanded')).toBe('false')
    await userEvent.click(detail)
    expect(detail.getAttribute('aria-expanded')).toBe('true')
  })
  it('clavier : flèches et pagination sans erreur', async () => {
    mount()
    const list = screen.getByRole('list', { name: /Liste des projets/ })
    list.focus()
    await userEvent.keyboard('{ArrowRight}{ArrowLeft}{End}{Home}')
    await userEvent.click(screen.getByRole('button', { name: /Aller au projet 3/ }))
    expect(errors).toEqual([])
  })
})

describe('Pages projet', () => {
  it.each(['active-directory-apache', 'infrastructure-voip-asterisk', 'segmentation-reseau-vlan', 'pfsense-snort'])('/projets/%s', async (slug) => {
    mount(`/projets/${slug}`)
    await screen.findByRole('heading', { level: 1 })
    for (const h of ['Présentation', 'Objectifs', 'Architecture générale', 'Technologies utilisées', 'Travaux pratiques et démarche', 'Captures d’écran', 'Résultats et enseignements']) expect(screen.getByRole('heading', { name: h })).toBeTruthy()
    expect(screen.queryByText(/GitHub/)).toBeNull() // aucun lien GitHub inventé
  })
  it('slug inconnu => retour à l’accueil', async () => {
    mount('/projets/inconnu')
    await waitFor(() => expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/FATOMA/))
  })
})

describe('Formulaire de contact', () => {
  const fill = async () => {
    await userEvent.type(screen.getByLabelText('Nom'), 'Awa Traoré')
    await userEvent.type(screen.getByLabelText('Email'), 'awa@example.com')
    await userEvent.type(screen.getByLabelText('Objet'), 'Opportunité')
    await userEvent.type(screen.getByLabelText('Message'), 'Bonjour, ceci est un message de test.')
  }
  it('succès : envoie du JSON vers /api/contact, confirme, vide le formulaire', async () => {
    const f = vi.fn(async (url: string, _init?: RequestInit) => (String(url).includes('/api/contact') ? new Response('{"ok":true}', { status: 200 }) : new Response('x', { headers: { 'content-type': 'text/html' } })))
    vi.stubGlobal('fetch', f); mount(); await fill()
    await userEvent.click(screen.getByRole('button', { name: /Envoyer/ }))
    await screen.findByText(/Message envoyé/)
    const call = f.mock.calls.find((c) => String(c[0]).includes('/api/contact'))!
    expect(call[1]?.method).toBe('POST')
    const sent = JSON.parse(String(call[1]?.body))
    expect(sent).toMatchObject({ name: 'Awa Traoré', email: 'awa@example.com', website: '' })
    expect((screen.getByLabelText('Nom') as HTMLInputElement).value).toBe('')
  })
  it('erreur serveur : message d’erreur affiché', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) => (String(url).includes('/api/contact') ? new Response('{"error":"Service d\'envoi indisponible."}', { status: 503 }) : new Response('x', { headers: { 'content-type': 'text/html' } }))))
    mount(); await fill()
    await userEvent.click(screen.getByRole('button', { name: /Envoyer/ }))
    await screen.findByText(/Service d'envoi indisponible/)
  })
  it('erreur réseau : message d’erreur affiché', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) => { if (String(url).includes('/api/contact')) throw new Error('offline'); return new Response('x', { headers: { 'content-type': 'text/html' } }) }))
    mount(); await fill()
    await userEvent.click(screen.getByRole('button', { name: /Envoyer/ }))
    await screen.findByText(/Connexion impossible/)
  })
})
