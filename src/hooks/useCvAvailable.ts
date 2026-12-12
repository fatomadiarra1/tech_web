import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

/** Vérifie que le PDF du CV existe vraiment (évite un lien cassé / une page HTML renvoyée par le rewrite SPA). */
export function useCvAvailable(): boolean {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const c = new AbortController()
    fetch(profile.cv, { method: 'HEAD', signal: c.signal })
      .then((r) => setOk(r.ok && (r.headers.get('content-type') ?? '').includes('pdf')))
      .catch(() => setOk(false))
    return () => c.abort()
  }, [])
  return ok
}
