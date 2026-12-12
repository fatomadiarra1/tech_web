import { useState } from 'react'
import { profile } from '../data/profile'

export function PhotoFrame({ priority = false, className = '' }: { priority?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative mx-auto aspect-[4/5] w-full max-w-sm ${className}`}>
      <div className="absolute -inset-3 overflow-hidden rounded-[2rem]" aria-hidden>
        <div className="ring-spin absolute left-1/2 top-1/2 h-[200%] w-[200%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,#2563EB,transparent_30%,#06B6D4,transparent_70%,#2563EB)] opacity-70" />
      </div>
      <div className="glass relative h-full w-full overflow-hidden rounded-[1.75rem] bg-ink-900 p-2 shadow-[0_0_60px_-10px_rgba(37,99,235,.6)]">
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-[1.4rem] bg-gradient-to-br from-ink-800 to-ink-900 text-center">
            <span className="text-gradient text-7xl font-extrabold tracking-tight">FD</span>
            <span className="px-6 text-xs text-mist">Photo professionnelle à ajouter :<br />public/images/fatoma-diarra.jpg</span>
          </div>
        ) : (
          <img
            src={profile.photo}
            alt="Portrait professionnel de Fatoma Diarra"
            width={640}
            height={800}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full rounded-[1.4rem] object-cover"
          />
        )}
      </div>
    </div>
  )
}
