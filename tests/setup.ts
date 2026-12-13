// jsdom n'implémente pas ces API
class IO { observe() {} unobserve() {} disconnect() {} takeRecords() { return [] } }
;(globalThis as any).IntersectionObserver = IO
Element.prototype.scrollIntoView = function () {}
window.scrollTo = (() => {}) as any
window.matchMedia = window.matchMedia || ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false }) as any)
Element.prototype.scrollTo = function () {} as any
