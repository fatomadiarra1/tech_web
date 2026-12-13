import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { ProjectSlider } from '../src/components/ProjectSlider'

// Simule une mise en page : conteneur 1000px, cartes de 400px espacées de 20px, 300px de marge de départ
function setup() {
  render(<MemoryRouter><ProjectSlider /></MemoryRouter>)
  const track = screen.getByRole('list', { name: /Liste des projets/ })
  let scrollLeft = 0
  Object.defineProperty(track, 'scrollLeft', { get: () => scrollLeft, set: (v: number) => { scrollLeft = v } })
  track.getBoundingClientRect = () => ({ left: 100, width: 1000, top: 0, height: 500, right: 1100, bottom: 500, x: 100, y: 0, toJSON() {} })
  Array.from(track.children).forEach((c, i) => {
    c.getBoundingClientRect = () => ({ left: 100 + 300 + i * 420 - scrollLeft, width: 400, top: 0, height: 400, right: 0, bottom: 0, x: 0, y: 0, toJSON() {} })
  })
  const calls: number[] = []
  track.scrollTo = ((o: ScrollToOptions) => { scrollLeft = o.left ?? 0; calls.push(scrollLeft) }) as typeof track.scrollTo
  return { calls }
}
const dots = () => screen.getAllByRole('button', { name: /Aller au projet/ })
const activeDot = () => dots().findIndex((d) => d.getAttribute('aria-current') === 'true')

beforeEach(() => { cleanup() })

describe('Slider : flèches', () => {
  it('flèche droite : avance carte par carte et centre chaque carte', async () => {
    const { calls } = setup()
    const nextBtn = screen.getByRole('button', { name: /Projet suivant/ })
    await userEvent.click(nextBtn); expect(activeDot()).toBe(1)
    await userEvent.click(nextBtn); expect(activeDot()).toBe(2)
    await userEvent.click(nextBtn); expect(activeDot()).toBe(3)
    expect(calls).toEqual([420, 840, 1260]) // décalage exact pour centrer la carte visée
  })
  it('flèche droite : reboucle de la dernière à la première, puis flèche gauche revient à la dernière', async () => {
    setup()
    const nextBtn = screen.getByRole('button', { name: /Projet suivant/ })
    for (let i = 0; i < 4; i++) await userEvent.click(nextBtn)
    expect(activeDot()).toBe(0)
    await userEvent.click(screen.getByRole('button', { name: /Projet précédent/ }))
    expect(activeDot()).toBe(3)
  })
  it('clics rapides pendant l’animation : aucun saut ni index répété', async () => {
    const { calls } = setup()
    const nextBtn = screen.getByRole('button', { name: /Projet suivant/ })
    await userEvent.dblClick(nextBtn)
    expect(activeDot()).toBe(2)
    expect(calls).toEqual([420, 840])
  })
  it('points de pagination : aller directement au projet', async () => {
    setup(); await userEvent.click(dots()[2]!); expect(activeDot()).toBe(2)
  })
})
